# Plantenleren

Vanilla HTML, CSS en JavaScript om Nederlandse soorten te leren herkennen met flashcards en meerkeuzevragen. De app is statisch en vereist geen buildstap of npm-packages.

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
- `js/progress.js`: lokale leerstatus en XP
- `photo-review.html` en `js/photo-review.js`: kandidaten bekijken en goedgekeurde foto's lokaal beheren
- `data/approved-photos.json`: catalogus met gecontroleerde foto's, bronvermelding en licentie
- `js/supabase.js`: account- en synchronisatiecode
- `data/mammals.js`, `data/herpetofauna.js`, `data/fish.js`, `data/mushrooms.js`, `data/mushrooms-extra.js`, `data/trees.js` en `data/trees-extra.js`: soorten per diergroep, inclusief natuurinformatie en foto's
- `data/species-sets.js`: gedeelde setindeling voor de app en fotoreviewtool

## Oefenstanden

De startpagina biedt twee keuzes. In de flashcardmodus zijn alle bestaande soortensets beschikbaar. De gamemodus gebruikt meerkeuzevragen uit de gekozen set; nog niet vrijgespeelde sets zijn vergrendeld. Een ronde bevat 25 vragen en biedt keuze uit vier of zes antwoorden. Afleiders komen uit dezelfde set en krijgen waar mogelijk soorten uit hetzelfde geslacht of dezelfde familie. Foute vragen keren terug in volgende rondes totdat ze goed zijn beantwoord.

## v0.5

Na het onthullen van een kaart toont de app per soort herkenningskenmerken en natuurinformatie zoals grootte, voorkomen, zeldzaamheid, zichtmoment, rol in het ecosysteem en bijzondere verhalen.

De setkiezer bevat Zoogdieren 1 (15 soorten), Zoogdieren 2 (25 soorten), Zoogdieren 3 & vissen 1 (18 soorten), Reptielen & amfibieën 1 (17 soorten), Paddenstoelen 1 (13 soorten), Paddenstoelen 2 (16 soorten), Paddenstoelen 3 (21 soorten) en Bomen 1 (31 soorten), Bomen 2 (28), Bomen 3 (25), Bomen 4 (26), Bomen 5 (22) en Bomen 6 (28). De gecombineerde zoogdieren- en vissenset behoudt de bestaande Zoogdieren 3-set-ID; leerresultaten blijven daardoor gekoppeld aan dezelfde soorten. De herpetofauna-set bevat zowel reptielen als amfibieën. De gewone moeilijkheidsstand blijft binnen de geselecteerde set.

Per soort kiest de fotoviewer willekeurig 3 tot en met 5 gecontroleerde foto's. Voor bomen zijn geen aparte fotocategorieën of onderdelen verplicht. De app laadt uitsluitend foto's uit de lokale goedgekeurde catalogus; ze worden niet tijdens het spelen van internet opgehaald. Sporen- en microscoopbeelden kunnen tijdens de beoordeling worden afgewezen.

Paddenstoelenkaarten tonen ook kenmerkende herkenningspunten, historie/naamgeving, eetbaarheid/giftigheid, groeiplaats, seizoen, sporenprint en mogelijke verwisselingen. Deze informatie is uitsluitend bedoeld voor educatie en herkenning, nooit als advies om wilde paddenstoelen te eten. Determinatie op basis van een foto is onveilig.

Bomenkaarten kunnen drie tot vijf lokaal opgeslagen foto's tonen, zonder verplichte categorie-indeling. De kaarten geven per soort onder meer hoogte, kroonbreedte, schors, bloeitijd, verspreiding, mogelijke verwisselingen, eetbaarheid en bereiding, historische betekenis en maximale leeftijd. Eet geen schors of onbekende boomdelen; eetbaarheid en bereiding zijn alleen informatief en vragen om zekere determinatie.

### Foto’s lokaal controleren

Start de app via `http://localhost` of HTTPS en open **Fotobeheer** vanaf de startpagina. Kies met **Kies projectmap** de repository-root (de map met `index.html`). De voorselectie toont alleen kandidaten waarbij de wetenschappelijke soortnaam of een opgegeven synoniem exact voorkomt in de bestandsnaam, beschrijving of Commons-categorie; categorie- en beschrijvingsmatches staan hoger. Controleer de afbeelding zelf, plus maker en licentie, en selecteer drie tot vijf foto's per soort. Met **Goedkeuren en opslaan** worden afbeeldingen als WebP in `assets/approved-photos/` opgeslagen en wordt `data/approved-photos.json` bijgewerkt. De app gebruikt daarna alleen deze goedgekeurde lokale bestanden. De browser bewaart je huidige beoordeling als lokaal concept. De mapkiezer vereist een moderne Chromium-browser en een veilige context zoals localhost of HTTPS.

De catalogus bevat per afbeelding de oorspronkelijke Commons-bestandsnaam, bron, maker, licentie, licentielink en lokaal bestandspad. Controleer altijd de licentievoorwaarden voordat je goedkeurt.

Lokale voortgang blijft bewaard onder de bestaande sleutel `soortenleren-v03-progress`.

## XP, niveaus en offlinefoto's

Een goed antwoord in de gamemodus levert 10 XP op; flashcards blijven vrij oefenen zonder XP of setvergrendeling. Je niveau stijgt iedere 100 XP. De eerste set is direct beschikbaar; daarna ontgrendelt telkens de volgende set bij 100 XP extra. XP en niveaus worden lokaal op het apparaat bewaard.

Goedgekeurde foto's zijn statische bestanden in de repository en zijn bij iedere spelstand lokaal beschikbaar, zonder IndexedDB-cache of netwerkdownload tijdens het spelen. Een internetverbinding is alleen nodig om kandidaten in de fotoreviewtool van Wikimedia Commons op te halen.

## Cloudflare Workers deployment

De app is ingesteld als Worker met statische bestanden, met de naam `plantenleren` in `wrangler.jsonc`. Koppel in Cloudflare deze Worker aan GitHub-repository `MickvanPlateringen/plantenleren` en selecteer `main` als productiebranch. Laat het build-commando leeg en gebruik het standaard deploy-commando `npx wrangler deploy`. Daarna publiceert iedere push naar `main` de app naar het bestaande `workers.dev`-adres.

## Supabase-status

De configuratie-interface en synchronisatiecode zijn aanwezig, maar Supabase-verzoeken zijn momenteel geblokkeerd door `blockedRequest()` in `js/supabase.js`. Inloggen en cloudsynchronisatie werken daarom nog niet; lokale voortgang werkt wel. Gebruik in clientcode uitsluitend een publishable key, nooit een secret- of service-role key.
