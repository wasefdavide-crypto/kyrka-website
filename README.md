# kyrka
kyrkans 

## Webbplatsen

Den återuppbyggda statiska webbplatsen öppnas via `index.html`. Servera
katalogen med valfri statisk webbserver.

Sidan innehåller kyrkans troslära, historia, helgon, gudstjänstinformation,
liturgi/Tasbeha-förklaringar, kalender, koptiskt datum, synaxarium,
gemenskap, Taraneem-bibliotek, Franco-konvertering, kontakt och sociala länkar.
Startsidan har ett bildspel som kan pausas och styras manuellt. Språk och tema
sparas lokalt i webbläsaren.

Synaxariet innehåller för närvarande endast korta sammanfattningar för
17 Kiahk och 22 Toba och är inte en fullständig lista över dagens minnen.
Datumuppgifterna bygger på St. Taklas synaxarieregister. Övriga dagar
visar att publicerat innehåll saknas.

## Medlemssystem

Medlemssidorna ansluter till Supabase-projektet som anges i
`supabase-config.js`. Klassinlägg och kommentarer är bara tillgängliga
för klassens medlemmar, dess utsedda ledare och ägaren. Endast ledare för
klassen och ägaren kan se eller spara klassens närvaro. Ägaren tilldelar
ledare per klass. Registreringen väljer exakt en klass och medlemmar kan inte
själva ändra den efteråt. Så här konfigureras ett nytt projekt:

1. Skapa ett nytt Supabase-projekt. Kör `supabase/member-system.sql` en gång
   i projektets SQL Editor. Kör inte skriptet i ett befintligt projekt utan
   att först granska hur det påverkar andra inloggningsflöden.
2. Om konton ska kunna användas utan e-postbekräftelse, inaktivera **Confirm
   email** i Authentication-inställningarna. Aktivera bara inloggningsmetoder
   som lämnar de uppgifter som formuläret kräver.
3. Ange projektets HTTPS-URL och **publishable key** (alternativt den äldre
   `anon`-nyckeln) i `supabase-config.js`. Filen är offentlig: lägg aldrig in
   `service_role`, `secret`-nycklar, lösenord eller andra hemligheter där.
4. Skapa ägarens konto via formuläret. Kopiera kontots exakta UUID från
   Supabase Authentication och kontrollera att det är rätt konto. En betrodd
   administratör kör sedan följande i SQL Editor, med UUID:t ersatt:

   ```sql
   insert into church_private.owners (user_id)
   values ('00000000-0000-0000-0000-000000000000')
   on conflict do nothing;
   ```

   Logga ut och in igen. Ägaren kan sedan utse och avsätta ledare i
   medlemsvyn. Ägarrollen ges aldrig automatiskt utifrån en e-postadress.
   Byte av medlemsklass måste utföras av en betrodd databasadministratör.

**Viktigt om integritet:** Utan e-postbekräftelse och utan godkännande av
klassval kan vem som helst registrera ett konto och välja en klass. Det
skyddar inte mot personer som utger sig för att vara medlemmar eller
registrerar flera konton. Använd inte systemet för känsliga uppgifter eller
barnuppgifter utan att först införa lämplig identitetskontroll, rutiner för
samtycke, lagringstid och säkerhetskopiering. En e-postadress som inte har
bekräftats är inte en tillförlitlig kanal för lösenordsåterställning.
Filuppladdningar och redigering av kalenderhändelser är inte implementerade.
När ett konto tas bort raderas dess profil, närvaroposter, egna kommentarer
och egna inlägg; kommentarer på dessa inlägg raderas också.

`npm install` återställer den låsta klientversionen. Den medföljande
`vendor/supabase.js` är den lokala webbläsarversionen av samma bibliotek;
licensvillkor för paketet och dess beroenden finns i `vendor/`. Vid uppgradering
av klienten måste den vendorerade filen och licenserna uppdateras. Kör `npm test` för de lokala
enhetstesterna. `supabase/test-auth-fixture.sql` och
`supabase/test-member-system.sql` är endast för en tillfällig PostgreSQL-
databas, inte ett riktigt Supabase-projekt.

## Säkerhetskopia

Ladda ner den senaste sparade versionen på arbetsgrenen via
https://github.com/wasefdavide-crypto/kyrka/archive/refs/heads/copilot/church-website-initial.zip
och spara den utanför GitHub. Repot är privat och kräver inloggning med
åtkomst. Arkivet innehåller inte chatthistorik eller filer utanför repot,
och nya ändringar måste pushas innan de finns med.
