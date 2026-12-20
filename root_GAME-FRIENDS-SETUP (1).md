# Vänner i Dagens hymn

Kör `supabase-game-friends.sql` i Supabase-projektets SQL Editor efter
`supabase-attendance.sql`. Ingen service role-nyckel ska läggas på hemsidan.

Inloggade spelare får en personlig kod när de öppnar Vänner. En spelare skickar
en förfrågan med mottagarens kod och mottagaren behöver godkänna den. Listan
uppdateras med knappen Uppdatera. Vänner kan tas bort och skickade förfrågningar
kan ångras.

Vänlistor och koder sparas i Supabase. Poäng och delning av inspelningar kräver
ett separat backend och ingår inte i denna funktion.
