# Biktbokning: installation

## 1. Installera databasen

I Supabase Dashboard väljer du projektet, öppnar **SQL Editor**, skapar en ny query och kör hela `supabase-confession-bookings.sql`. Kör den efter `supabase-attendance.sql`. Den skapar 30-minuterstider på söndagar 12:30–15:00 för de kommande 12 veckorna.

## 2. Tilldela prästernas konton

Skapa eller bekräfta ett vanligt inloggningskonto för vardera prästen. Logga in som Owner på hemsidan, öppna **Medlem & ledare** och använd **Hantera behörigheter** för att tilldela rätt konto till Fr. Youhanna Botrous respektive Fr. Anthony Mamdouh.

Prästen loggar sedan in med sitt konto och ser sina bokningar under **Biktider**. Endast den tilldelade prästen kan läsa bokarnas namn och e-post. Owner och den andra prästen kan inte hämta de uppgifterna via webbplatsen.

## 3. Konfigurera e-postpåminnelser

1. Verifiera en avsändardomän i Resend.
2. Deploya funktionen från den här katalogen med Supabase CLI:

   ```sh
   supabase functions deploy confession-reminders
   ```

3. Lägg in Edge Function-hemligheterna. Använd Resend-API-nyckeln, en verifierad avsändaradress och en egen lång slumpmässig cron-hemlighet:

   ```sh
   supabase secrets set RESEND_API_KEY=re_... CONFESSION_FROM_EMAIL="Kyrkan <bikt@din-verifierade-domän.se>" CONFESSION_CRON_SECRET="DIN-LANGA-SLUMPMASSIGA-HEMLIGHET"
   ```

   Supabase tillhandahåller `SUPABASE_URL` och `SUPABASE_SERVICE_ROLE_KEY` till Edge Functions.

4. I Supabase **SQL Editor**, ersätt projektadressen och samma cron-hemlighet i följande SQL och kör den:

   ```sql
   select vault.create_secret(
     'https://DITT-PROJEKT.supabase.co/functions/v1/confession-reminders',
     'confession_function_url'
   );

   select vault.create_secret(
     'DIN-LANGA-SLUMPMASSIGA-HEMLIGHET',
     'confession_cron_secret'
   );
   ```

5. Kör hela `supabase/schedule-confession-reminders.sql`. Den aktiverar Supabase Cron och anropar funktionen var femte minut. Därmed skickas bokningspåminnelser 24 timmar och 1 timme före tiden samt en månad efter den senaste bokade tiden. En månadspåminnelse hoppas över om personen redan har bokat en senare tid.

## Begränsningar

- Bokning kräver inloggning och en e-postadress på kontot.
- Varje präst har separata tider; samma klockslag kan bokas hos båda.
- En unik databasbegränsning avgör först-till-kvarn även om två personer bokar samtidigt.
- Bekräfta e-postleverans och schemalagd körning i Resend respektive Supabase Logs innan systemet används skarpt.
