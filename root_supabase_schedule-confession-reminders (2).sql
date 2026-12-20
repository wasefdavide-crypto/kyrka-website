-- Create these two Supabase Vault secrets before running this script:
-- confession_function_url = https://YOUR_PROJECT_REF.supabase.co/functions/v1/confession-reminders
-- confession_cron_secret = the same random value as CONFESSION_CRON_SECRET in the Edge Function

create extension if not exists pg_cron;
create extension if not exists pg_net with schema extensions;

select cron.unschedule(jobid)
from cron.job
where jobname = 'confession-email-reminders';

select cron.schedule(
  'confession-email-reminders',
  '*/5 * * * *',
  $job$
    select net.http_post(
      url := (select decrypted_secret from vault.decrypted_secrets where name = 'confession_function_url'),
      headers := jsonb_build_object(
        'content-type', 'application/json',
        'x-cron-secret', (select decrypted_secret from vault.decrypted_secrets where name = 'confession_cron_secret')
      ),
      body := '{}'::jsonb
    );
  $job$
);
