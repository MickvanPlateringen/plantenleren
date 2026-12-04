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
- `data/mammals.js`, `data/herpetofauna.js`, `data/fish.js`, `data/mushrooms.js`, `data/mushrooms-extra.js`, `data/trees.js` en `data/trees-extra.js`: soorten per diergroep, inclusief natuurinformatie en foto's

## Oefenstanden

Naast de bestaande kaartmodus is er een meerkeuzestand met 25 vragen per eerste ronde en keuze uit vier of zes antwoorden. De antwoordopties komen uit dezelfde soortgroep en krijgen waar mogelijk soorten uit hetzelfde geslacht of dezelfde familie als afleiders; als die er te weinig zijn, vult de app aan met verwante soorten. Na iedere ronde worden alleen fout beantwoorde vragen herhaald, totdat alle vragen een keer goed zijn beantwoord. De beschikbare groepen zijn zoogdieren, paddenstoelen, bomen en overig (reptielen, amfibieën en vissen); planten, insecten en vogels verschijnen zodra die soortensets zijn toegevoegd. Bij een groep met minder dan 25 soorten kan een soort binnen de eerste ronde vaker voorkomen.

## v0.5

Na het onthullen van een kaart toont de app per soort herkenningskenmerken en natuurinformatie zoals grootte, voorkomen, zeldzaamheid, zichtmoment, rol in het ecosysteem en bijzondere verhalen.

De setkiezer bevat Zoogdieren 1 (15 soorten), Zoogdieren 2 (25 soorten), Zoogdieren 3 & vissen 1 (18 soorten), Reptielen & amfibieën 1 (17 soorten), Paddenstoelen 1 (13 soorten), Paddenstoelen 2 (16 soorten), Paddenstoelen 3 (21 soorten) en Bomen 1 (31 soorten), Bomen 2 (28), Bomen 3 (25), Bomen 4 (26), Bomen 5 (22) en Bomen 6 (28). De gecombineerde zoogdieren- en vissenset behoudt de bestaande Zoogdieren 3-set-ID; leerresultaten blijven daardoor gekoppeld aan dezelfde soorten. De herpetofauna-set bevat zowel reptielen als amfibieën. De gewone moeilijkheidsstand blijft binnen de geselecteerde set.

Per soort kiest de fotoviewer willekeurig 2 tot en met 5 verschillende foto's. Bomen tonen steeds drie afzonderlijke foto's: de boom, het blad en de vrucht, bes, zaad of kegel. Waar Wikimedia Commons dit vermeldt, probeert de selectie variatie in geslacht, leeftijd en aanzicht mee te nemen en toont zij die kenmerken bij de foto. Als er lokaal minder dan twee foto's zijn, vult de app de fotopool aan via Wikimedia Commons en toont de bron en licentie. Sporen- en microscoopbeelden worden voor paddenstoelen uitgesloten; anatomische tekeningen kunnen wel worden gebruikt. Hiervoor is een internetverbinding nodig; de nieuwe sets gebruiken Wikimedia Commons voor hun foto's.

Paddenstoelenkaarten tonen ook kenmerkende herkenningspunten, historie/naamgeving, eetbaarheid/giftigheid, groeiplaats, seizoen, sporenprint en mogelijke verwisselingen. Deze informatie is uitsluitend bedoeld voor educatie en herkenning, nooit als advies om wilde paddenstoelen te eten. Determinatie op basis van een foto is onveilig.

Bomenkaarten tonen afzonderlijke foto's van de boom, het blad en de vrucht, bes, zaad of kegel via Wikimedia Commons. De kaarten geven per soort onder meer hoogte, kroonbreedte, schors, bloeitijd, verspreiding, mogelijke verwisselingen, eetbaarheid en bereiding, historische betekenis en maximale leeftijd. Eet geen schors of onbekende boomdelen; eetbaarheid en bereiding zijn alleen informatief en vragen om zekere determinatie.

Als Commons via de wetenschappelijke naam of soortcategorie minder dan twee foto's vindt, probeert de fotoviewer ook alternatieve wetenschappelijke namen en de Nederlandse soortnaam. Als er daarna nog steeds minder dan twee bruikbare foto's zijn, meldt de app dat expliciet in plaats van foto's van een andere soort te tonen.

Lokale voortgang blijft bewaard onder de bestaande sleutel `soortenleren-v03-progress`.

## Cloudflare Workers deployment

De app is ingesteld als Worker met statische bestanden, met de naam `plantenleren` in `wrangler.jsonc`. Koppel in Cloudflare deze Worker aan GitHub-repository `MickvanPlateringen/plantenleren` en selecteer `main` als productiebranch. Laat het build-commando leeg en gebruik het standaard deploy-commando `npx wrangler deploy`. Daarna publiceert iedere push naar `main` de app naar het bestaande `workers.dev`-adres.

## Supabase-status

De configuratie-interface en synchronisatiecode zijn aanwezig, maar Supabase-verzoeken zijn momenteel geblokkeerd door `blockedRequest()` in `js/supabase.js`. Inloggen en cloudsynchronisatie werken daarom nog niet; lokale voortgang werkt wel. Gebruik in clientcode uitsluitend een publishable key, nooit een secret- of service-role key.
