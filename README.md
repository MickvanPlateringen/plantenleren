# Plantenleren

Vanilla HTML, CSS en JavaScript om Nederlandse soorten te leren herkennen met flashcards en meerkeuzevragen. De app is statisch en vereist geen buildstap of npm-packages.

## Lokaal starten

Serveer de repository-root met een lokale HTTP-server, bijvoorbeeld:

```powershell
python -m http.server 8000
```

Open daarna `http://localhost:8000`. Een HTTP-server voorkomt problemen met het laden van JavaScript-modules vanuit `file://`.

## Installeren als webapp

De site is een PWA en kan via HTTPS in een moderne browser aan het startscherm worden toegevoegd. Op localhost werkt dit ook zonder HTTPS. De leermodule, soorten en voortgangsschermen worden vooraf beschikbaar gemaakt voor offline gebruik; bezochte lokale foto's worden daarna eveneens gecachet. Foto's ophalen in fotobeheer en accountsynchronisatie vereisen een internetverbinding.

## Projectstructuur

- `index.html`: pagina en bediening
- `styles.css`: presentatie en responsive styling
- `js/app.js`: spel, kaarten en fotoviewer
- `manifest.webmanifest`, `service-worker.js` en `js/pwa.js`: PWA-installatie en offline cache
- `js/progress.js`: lokale leerstatus en XP
- `photo-review.html` en `js/photo-review.js`: kandidaten bekijken en goedgekeurde foto's lokaal beheren
- `data/approved-photos.json`: catalogus met gecontroleerde foto's, bronvermelding en licentie
- `js/supabase.js`: account- en synchronisatiecode
- `data/mammals.js`, `data/herpetofauna.js`, `data/fish.js`, `data/mushrooms.js`, `data/mushrooms-extra.js`, `data/trees.js`, `data/trees-extra.js` en `data/plants*.js`: soorten per soortgroep, inclusief natuurinformatie en foto's
- `data/species-sets.js`: gedeelde setindeling voor de app en fotoreviewtool

## Oefenstanden

De startpagina biedt twee keuzes. In de flashcardmodus zijn alle bestaande soortensets beschikbaar. De gamemodus gebruikt meerkeuzevragen uit de gekozen set; nog niet vrijgespeelde sets zijn vergrendeld. Een ronde bevat 25 vragen en biedt keuze uit vier of zes antwoorden. Afleiders komen uit dezelfde set en krijgen waar mogelijk soorten uit hetzelfde geslacht of dezelfde familie. Foute vragen keren terug in volgende rondes totdat ze goed zijn beantwoord.

## v0.6

De hoofdmodule wordt al tijdens het inlezen van de HTML gepreload, zodat de browser eerder kan beginnen met het laden van de app en de bijbehorende modules. De serviceworker-cache is vernieuwd zodat bestaande installaties de bijgewerkte app-shell ophalen.

## v0.5

Na het onthullen van een kaart toont de app per soort herkenningskenmerken en natuurinformatie zoals grootte, voorkomen, zeldzaamheid, zichtmoment, rol in het ecosysteem en bijzondere verhalen.

De setkiezer bevat Zoogdieren 1 (15 soorten), Zoogdieren 2 (25 soorten), Zoogdieren 3 & vissen 1 (18 soorten), Reptielen & amfibieën 1 (17 soorten), Paddenstoelen 1 (13 soorten), Paddenstoelen 2 (16 soorten), Paddenstoelen 3 (21 soorten), Bomen 1 (31 soorten), Bomen 2 (28), Bomen 3 (25), Bomen 4 (26), Bomen 5 (22), Bomen 6 (28), Planten 1 (23), Planten 2 (40), Planten 3 (46), Planten 4 (36) en Planten 5 (27 soorten). De gecombineerde zoogdieren- en vissenset behoudt de bestaande Zoogdieren 3-set-ID; leerresultaten blijven daardoor gekoppeld aan dezelfde soorten. De herpetofauna-set bevat zowel reptielen als amfibieën. Plantkaarten tonen onder meer hoogte, eetbaarheid, traditionele medicinale toepassingen, historie, groeivorm, bloei en leefgebied.

Per soort toont de fotoviewer willekeurig 1 tot en met 5 foto's. Goedgekeurde lokale foto's worden gebruikt als die beschikbaar zijn; anders zoekt de app tijdens het spelen automatisch op Wikimedia Commons. Hiervoor is een internetverbinding nodig. Sporen- en microscoopbeelden worden voor paddenstoelen uitgesloten.

Paddenstoelenkaarten tonen ook kenmerkende herkenningspunten, historie/naamgeving, eetbaarheid/giftigheid, groeiplaats, seizoen, sporenprint en mogelijke verwisselingen. Deze informatie is uitsluitend bedoeld voor educatie en herkenning, nooit als advies om wilde paddenstoelen te eten. Determinatie op basis van een foto is onveilig.

Bomenkaarten kunnen 1 tot en met 5 foto's tonen, zonder verplichte categorie-indeling. De kaarten geven per soort onder meer hoogte, kroonbreedte, schors, bloeitijd, verspreiding, mogelijke verwisselingen, eetbaarheid en bereiding, historische betekenis en maximale leeftijd. Eet geen schors of onbekende boomdelen; eetbaarheid en bereiding zijn alleen informatief en vragen om zekere determinatie.

### Foto’s lokaal beheren

Fotobeheer is optioneel en is rechtstreeks beschikbaar via `photo-review.html`. Kies met **Kies projectmap** de repository-root (de map met `index.html`). **Automatisch verzamelen en opslaan** doorzoekt de soorten die nog geen complete set hebben en bewaart drie Commons-afbeeldingen per soort met een exacte wetenschappelijke naam-match in categorie of beschrijving en beschikbare maker- en licentiegegevens. Voltooide soorten worden overgeslagen; twijfelgevallen of soorten met minder dan drie geschikte kandidaten worden niet opgeslagen. Je kunt het proces na de huidige soort stoppen en later opnieuw starten.

Voor dieren past de tool ook een metadatafilter toe voor termen rond schedels, skeletten, kadavers en taxidermie, gevolgd door lokale beeldclassificatie met CLIP via Transformers.js. De Transformers.js-module en het model worden van esm.sh en Hugging Face geladen; het model wordt in de browsercache bewaard. De Commons-afbeeldingen worden in de browser beoordeeld en niet naar een AI-dienst geüpload. Een foto wordt alleen meegenomen als de modelscore voor een levend dier minstens 0,55 is en minstens 0,20 hoger ligt dan de beste score voor een dood dier, skelet of taxidermie. Dit is een conservatieve automatische schatting, geen garantie; controleer steekproefsgewijs afbeeldingen en licenties.

Afbeeldingen worden als WebP in `assets/approved-photos/` opgeslagen en `data/approved-photos.json` wordt bijgewerkt. De app gebruikt deze bestanden wanneer ze beschikbaar zijn en haalt anders tijdens het spelen foto's op bij Wikimedia Commons. De mapkiezer vereist een moderne Chromium-browser en een veilige context zoals localhost of HTTPS.

De catalogus bevat per afbeelding de oorspronkelijke Commons-bestandsnaam, bron, maker, licentie, licentielink en lokaal bestandspad. Controleer altijd de licentievoorwaarden voordat je goedkeurt.

Lokale voortgang blijft bewaard onder de bestaande sleutel `soortenleren-v03-progress`.

## XP, niveaus en offlinefoto's

Een goed antwoord in de gamemodus levert 10 XP op; flashcards blijven vrij oefenen zonder XP of setvergrendeling. Je niveau stijgt iedere 100 XP. De eerste set is direct beschikbaar; daarna ontgrendelt telkens de volgende set bij 100 XP extra. XP en niveaus worden lokaal op het apparaat bewaard.

Goedgekeurde foto's zijn statische bestanden in de repository en zijn bij iedere spelstand lokaal beschikbaar, zonder IndexedDB-cache of netwerkdownload tijdens het spelen. Een internetverbinding is alleen nodig om kandidaten in de fotoreviewtool van Wikimedia Commons op te halen.

## Cloudflare Workers deployment

De app is ingesteld als Worker met statische bestanden, met de naam `plantenleren` in `wrangler.jsonc`. Koppel in Cloudflare deze Worker aan GitHub-repository `MickvanPlateringen/plantenleren` en selecteer `main` als productiebranch. Laat het build-commando leeg en gebruik het standaard deploy-commando `npx wrangler deploy`. Daarna publiceert iedere push naar `main` de app naar het bestaande `workers.dev`-adres.

## Supabase-status

De configuratie-interface en synchronisatiecode zijn aanwezig, maar Supabase-verzoeken zijn momenteel geblokkeerd door `blockedRequest()` in `js/supabase.js`. Inloggen en cloudsynchronisatie werken daarom nog niet; lokale voortgang werkt wel. Gebruik in clientcode uitsluitend een publishable key, nooit een secret- of service-role key.
