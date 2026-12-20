export function createFriendsView(React) {
  const h = React.createElement;
  const buttonClass = "min-h-11 rounded-full border border-gold px-4 text-sm text-gold disabled:opacity-50";

  function FriendList({ title, items, actions, busy }) {
    if (!items.length) return null;
    return h("section", { className: "grid gap-2" },
      h("h3", { className: "font-display text-xl text-gold" }, title),
      h("ul", { className: "grid gap-2" }, items.map(item =>
        h("li", { key: item.id, className: "grid gap-2 rounded-2xl border border-line p-3" },
          h("span", { className: "break-words text-ivory" }, item.name),
          h("div", { className: "flex flex-wrap gap-2" }, actions.map(action =>
            h("button", {
              key: action.label,
              type: "button",
              className: buttonClass,
              disabled: busy,
              onClick: () => action.run(item.id)
            }, action.label)
          ))
        )
      ))
    );
  }

  return function FriendsView({ user, pending }) {
    const [data, setData] = React.useState(null);
    const [code, setCode] = React.useState("");
    const [loading, setLoading] = React.useState(false);
    const [busy, setBusy] = React.useState(false);
    const [error, setError] = React.useState("");
    const [message, setMessage] = React.useState("");
    const mounted = React.useRef(false);

    React.useEffect(() => {
      mounted.current = true;
      if (user) {
        setLoading(true);
        const service = window.CHURCH_GAME_SESSION.friends;
        const request = service
          ? service.load()
          : Promise.reject(new Error("Vänfunktionen kunde inte anslutas till hemsidan."));
        request.then(result => {
          if (mounted.current) setData(result);
        }).catch(reason => {
          if (mounted.current) setError(reason.message || "Vänlistan kunde inte hämtas.");
        }).finally(() => {
          if (mounted.current) setLoading(false);
        });
      }
      return () => { mounted.current = false; };
    }, [user?.id]);

    async function perform(action, success) {
      const service = window.CHURCH_GAME_SESSION.friends;
      if (!service) {
        setError("Vänfunktionen kunde inte anslutas till hemsidan.");
        return;
      }
      setBusy(true);
      setError("");
      setMessage("");
      try {
        await action(service);
        const result = await service.load();
        if (mounted.current) {
          setData(result);
          setMessage(success);
        }
      } catch (reason) {
        if (mounted.current) setError(reason.message || "Vänfunktionen kunde inte uppdateras.");
      } finally {
        if (mounted.current) setBusy(false);
      }
    }

    function send(event) {
      event.preventDefault();
      const normalized = code.toUpperCase().replace(/[\s-]/g, "");
      if (!/^[0-9A-F]{12}$/.test(normalized)) {
        setError("Ange en spelarkod med 12 tecken.");
        return;
      }
      void perform(async service => {
        await service.send(normalized);
        if (mounted.current) setCode("");
      }, "Vänförfrågan har skickats.");
    }

    const content = [
      h("h2", { key: "title", className: "font-display text-3xl text-ivory" }, "Vänner")
    ];
    if (pending) {
      content.push(h("p", { key: "pending", className: "text-sand" }, "Kontrollerar inloggningen …"));
    } else if (!user) {
      content.push(
        h("p", { key: "intro", className: "text-sm text-sand" }, "Logga in med ditt konto på hemsidan för att lägga till vänner."),
        h("a", { key: "login", href: "/login", className: buttonClass }, "Logga in")
      );
    } else {
      if (loading) content.push(h("p", { key: "loading", className: "text-sand" }, "Hämtar vänner …"));
      if (data) {
        const formattedCode = data.code.match(/.{1,4}/g).join("-");
        content.push(
          h("div", { key: "code", className: "grid gap-2 rounded-2xl border border-gold p-4" },
            h("p", { className: "text-sm text-sand" }, "Din spelarkod"),
            h("strong", { className: "break-all text-xl tracking-wider text-gold" }, formattedCode),
            h("p", { className: "text-xs text-sand" }, "Dela koden med personen du vill bli vän med.")
          ),
          h("form", { key: "form", className: "grid gap-2", onSubmit: send },
            h("label", { htmlFor: "friend-code", className: "text-sm text-sand" }, "Vännens spelarkod"),
            h("input", {
              id: "friend-code", value: code, maxLength: 20, autoComplete: "off",
              className: "min-h-11 rounded-2xl border border-line bg-umber px-3 text-ivory",
              placeholder: "XXXX-XXXX-XXXX", onChange: event => setCode(event.target.value)
            }),
            h("button", { type: "submit", disabled: busy, className: buttonClass }, "Skicka vänförfrågan")
          ),
          h(FriendList, {
            key: "incoming", title: "Inkommande förfrågningar", items: data.incoming, busy,
            actions: [
              { label: "Godkänn", run: id => void perform(service => service.respond(id, true), "Vänförfrågan har godkänts.") },
              { label: "Neka", run: id => void perform(service => service.respond(id, false), "Vänförfrågan har nekats.") }
            ]
          }),
          h(FriendList, {
            key: "outgoing", title: "Skickade förfrågningar", items: data.outgoing, busy,
            actions: [{ label: "Ångra", run: id => void perform(service => service.remove(id), "Vänförfrågan har tagits bort.") }]
          }),
          h(FriendList, {
            key: "friends", title: "Dina vänner", items: data.friends, busy,
            actions: [{ label: "Ta bort", run: id => void perform(service => service.remove(id), "Vännen har tagits bort.") }]
          }),
          h("button", {
            key: "refresh", type: "button", className: buttonClass, disabled: busy,
            onClick: () => void perform(() => Promise.resolve(), "Vänlistan har uppdaterats.")
          }, "Uppdatera"),
          h("p", { key: "scores", className: "text-xs text-sand" }, "Poäng och delning av inspelningar är inte tillgängliga ännu.")
        );
      }
      if (!loading && !data) {
        content.push(h("button", {
          key: "retry", type: "button", className: buttonClass, disabled: busy,
          onClick: () => void perform(() => Promise.resolve(), "Vänlistan har uppdaterats.")
        }, "Försök igen"));
      }
    }
    if (error) content.push(h("p", { key: "error", role: "alert", className: "text-sm text-gold" }, error));
    if (message) content.push(h("p", { key: "message", role: "status", className: "text-sm text-sand" }, message));
    return h("section", { className: "grid gap-4 rounded-3xl border border-line bg-panel p-5 rise-in" }, content);
  };
}
