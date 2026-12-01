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
- `data/mammals.js`: zoogdiersoorten verdeeld in sets, inclusief natuurinformatie en foto's

## v0.4

Na het onthullen van een kaart toont de app per soort herkenningskenmerken en natuurinformatie zoals grootte, voorkomen, zeldzaamheid, zichtmoment, rol in het ecosysteem en bijzondere verhalen.

De setkiezer onderscheidt Zoogdieren 1 (15 soorten), Zoogdieren 2 (25 soorten) en Zoogdieren 3 (10 soorten). De gewone moeilijkheidsstand blijft binnen de geselecteerde set.

Lokale voortgang blijft bewaard onder de bestaande sleutel `soortenleren-v03-progress`.

## Cloudflare Workers deployment

De app is ingesteld als Worker met statische bestanden, met de naam `plantenleren` in `wrangler.jsonc`. Koppel in Cloudflare deze Worker aan GitHub-repository `MickvanPlateringen/plantenleren` en selecteer `main` als productiebranch. Laat het build-commando leeg en gebruik het standaard deploy-commando `npx wrangler deploy`. Daarna publiceert iedere push naar `main` de app naar het bestaande `workers.dev`-adres.

## Supabase-status

De configuratie-interface en synchronisatiecode zijn aanwezig, maar Supabase-verzoeken zijn momenteel geblokkeerd door `blockedRequest()` in `js/supabase.js`. Inloggen en cloudsynchronisatie werken daarom nog niet; lokale voortgang werkt wel. Gebruik in clientcode uitsluitend een publishable key, nooit een secret- of service-role key.
