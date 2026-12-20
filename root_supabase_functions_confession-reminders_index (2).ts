const supabaseUrl = Deno.env.get("SUPABASE_URL");
const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
const resendApiKey = Deno.env.get("RESEND_API_KEY");
const fromEmail = Deno.env.get("CONFESSION_FROM_EMAIL");
const cronSecret = Deno.env.get("CONFESSION_CRON_SECRET");

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]!);
}

Deno.serve(async request => {
  if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });
  if (!cronSecret || request.headers.get("x-cron-secret") !== cronSecret) {
    return new Response("Unauthorized", { status: 401 });
  }
  if (!supabaseUrl || !serviceRoleKey || !resendApiKey || !fromEmail) {
    console.error("Missing Supabase or Resend function secrets.");
    return new Response("Email reminder service is not configured", { status: 500 });
  }

  const rpc = async (name: string, body: Record<string, unknown>) => {
    const response = await fetch(`${supabaseUrl}/rest/v1/rpc/${name}`, {
      method: "POST",
      headers: {
        apikey: serviceRoleKey,
        authorization: `Bearer ${serviceRoleKey}`,
        "content-type": "application/json"
      },
      body: JSON.stringify(body)
    });
    if (!response.ok) throw new Error(`${name} failed: ${response.status} ${await response.text()}`);
    return response.status === 204 ? null : response.json();
  };

  let reminders: Array<{
    reminder_id: string;
    to_email: string;
    recipient_name: string;
    priest_name: string;
    appointment_at: string;
    reminder_kind: "24h" | "1h" | "monthly";
  }>;
  try {
    reminders = await rpc("claim_confession_email_reminders", {}) || [];
  } catch (error) {
    console.error("Could not claim confession reminders:", error);
    return new Response("Could not load reminders", { status: 500 });
  }

  let sent = 0;
  for (const reminder of reminders) {
    const appointment = new Intl.DateTimeFormat("sv-SE", {
      weekday: "long",
      day: "numeric",
      month: "long",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Stockholm"
    }).format(new Date(reminder.appointment_at));
    const monthly = reminder.reminder_kind === "monthly";
    const subject = monthly ? "Dags att boka en ny biktid" : "Påminnelse om din bokade biktid";
    const message = monthly
      ? "Det har gått en månad sedan din senaste bokade biktid. Du är välkommen att boka en ny tid."
      : `En påminnelse om din biktid hos ${reminder.priest_name} ${appointment}.`;
    const html = `<p>${escapeHtml(reminder.recipient_name)},</p><p>${escapeHtml(message)}</p><p>${monthly ? "" : `${escapeHtml(reminder.priest_name)} · ${escapeHtml(appointment)}`}</p><p>Vänliga hälsningar<br>St. Kirellos &amp; St. Antonious</p>`;

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          authorization: `Bearer ${resendApiKey}`,
          "content-type": "application/json"
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [reminder.to_email],
          subject,
          html,
          text: `${reminder.recipient_name},\n\n${message}\n\nVänliga hälsningar\nSt. Kirellos & St. Antonious`
        })
      });
      if (!response.ok) throw new Error(`Resend failed: ${response.status} ${await response.text()}`);
      await rpc("complete_confession_email_reminder", {
        target_reminder_id: reminder.reminder_id,
        delivered: true
      });
      sent += 1;
    } catch (error) {
      console.error(`Could not send reminder ${reminder.reminder_id}:`, error);
      try {
        await rpc("complete_confession_email_reminder", {
          target_reminder_id: reminder.reminder_id,
          delivered: false
        });
      } catch (releaseError) {
        console.error(`Could not release reminder ${reminder.reminder_id}:`, releaseError);
      }
    }
  }

  return Response.json({ claimed: reminders.length, sent });
});
