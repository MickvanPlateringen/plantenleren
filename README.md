# Plantenleren

Vanilla HTML, CSS en JavaScript flashcards voor het herkennen van Nederlandse soorten. De app is statisch en vereist geen buildstap of npm-packages.

## Lokaal starten

Serveer de repository-root met een lokale HTTP-server, bijvoorbeeld:

```powershell
python -m http.server 8000
```

Open daarna `http://localhost:8000`. Een HTTP-server voorkomt problemen met het laden van JavaScript-modules vanuit `file://`.

## Projectstructuur

- `index.html`: pagina en bediening
- `styles.css`: presentatie en responsive styling
- `js/app.js`: spel, kaarten en fotoviewer
- `js/progress.js`: lokale leerstatus
- `js/supabase.js`: account- en synchronisatiecode
- `data/mammals.js`: zoogdiersoorten verdeeld in Zoogdieren 1 en Zoogdieren 2, inclusief natuurinformatie en foto's

## v0.4

Na het onthullen van een kaart toont de app per soort herkenningskenmerken en natuurinformatie zoals grootte, voorkomen, zeldzaamheid, zichtmoment, rol in het ecosysteem en bijzondere verhalen.

De setkiezer onderscheidt Zoogdieren 1 (15 soorten) en Zoogdieren 2 (25 soorten). De gewone moeilijkheidsstand blijft binnen de geselecteerde set.

Lokale voortgang blijft bewaard onder de bestaande sleutel `soortenleren-v03-progress`.

## Supabase-status

De configuratie-interface en synchronisatiecode zijn aanwezig, maar Supabase-verzoeken zijn momenteel geblokkeerd door `blockedRequest()` in `js/supabase.js`. Inloggen en cloudsynchronisatie werken daarom nog niet; lokale voortgang werkt wel. Gebruik in clientcode uitsluitend een publishable key, nooit een secret- of service-role key.
