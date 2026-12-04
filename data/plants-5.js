import { createPlant } from './plants.js';

export const plantSet5 = {
  id: 'planten-5',
  name: 'Planten 5',
  species: [
    createPlant('gewone-duivenkervel', 'Gewone duivenkervel', 'Fumaria officinalis', {
      family: 'Papaverfamilie (Papaveraceae)',
      growthForm: 'Eenjarige, liggende tot opstijgende plant met holle, zwak vertakte stengels.',
      height: '10-60 cm.',
      leaves: 'Fijngeveerd verdeelde bladeren met smalle, grijsgroene slippen.',
      flower: 'Roze tot paarsrode, spoorachtige lipbloemen in korte, losse trosjes.',
      habitat: 'Akkerland, moestuinen, randen en voedselrijke verstoorde grond.',
      flowering: 'April-oktober.',
      distribution: 'Lokaal tot vrij algemeen in Nederland.',
      rarity: 'Niet zeldzaam op akkers en in tuinen.',
      lookalikes: 'Rankende helmbloem heeft doorgaans rankende bladeren en heeft vaker witte toppen.',
      ecosystemRole: 'Vroege nectarbron voor bijen en andere insecten.',
      fact: 'Het Engelse soortnaam offinale wijst naar voormalig medisch gebruik.',
      story: 'De witroze bloemen met donkere lippen lijken op kleine duivenkopjes.',
      edibility: 'Niet als voedsel gebruiken; eetbaarheid is onzeker en verwarring met andere fijn verdeelde planten is mogelijk.',
      medicinalUse: 'Historisch als maag- en leverkruid genoemd, maar niet voor zelfmedicatie; onvoldoende bewijs voor een veilige toepassing.',
      history: 'Duivenkervel kreeg zijn naam door de fijn verdeelde, soms duifachtige bloemen.'
    }, [
      'Fijn geveerde, grijsgroene bladeren.',
      'Roze bloemen met een duidelijke spoor en donkerder top.',
      'Eenjarige, slanke plant met liggende tot opstijgende stengels.'
    ], ['common fumitory', 'gewone duivenkervel']),

    createPlant('heggewikke', 'Heggewikke', 'Vicia sepium', {
      family: 'Vlinderbloemenfamilie (Fabaceae)',
      growthForm: 'Overblijvende klimplant met zwakke, vertakte stengels.',
      height: '30-100 cm lang.',
      leaves: 'Geveerde bladeren met 4-9 paar smalle blaadjes en een gevorkte rank.',
      flower: 'Blauwviolette tot roodviolette vlinderbloemen in korte, zittende trosjes in bladoksels.',
      habitat: 'Heggen, bosranden, struiken en ruige graslanden.',
      flowering: 'April-juni.',
      distribution: 'Algemeen in Nederland op beschutte, matig droge standplaatsen.',
      rarity: 'Algemeen.',
      lookalikes: 'Vogelwikke heeft langere bloemclusters aan een steel; bosvogelwikke verschilt in blad en bloeiwijze.',
      ecosystemRole: 'Bindt stikstof via wortelknolletjes en voedt bijen.',
      fact: 'De soort is vrijwel zittend bloeiend: het bloemhoofdje zit dicht bij de stengel.',
      story: 'Heggewikke klimt met zachte rankjes door ondergroei.',
      edibility: 'Zaden zijn niet rauw veilig en kunnen op blaasjes lijken; onrijpe zaden niet eten zonder deskundige voedingsoorsprong.',
      medicinalUse: 'Geen goed onderbouwde medicinale toepassing; niet als zelfbehandeling gebruiken.',
      history: 'De soort wordt al lang gezien als onderdeel van natuurlijke heggen en als voedsel voor honingbijen.'
    }, [
      'Paarsblauwe vlinderbloemen in okselstand.',
      'Geveerde bladeren eindigend in een gevorkte rank.',
      'Overblijvende, zwakke klimstengels.'
    ], ['bush vetch', 'heggewikke']),

    createPlant('grote-kattenstaart', 'Grote kattenstaart', 'Lythrum salicaria', {
      family: 'Kattenstaartfamilie (Lythraceae)',
      growthForm: 'Overblijvende, stevige oeverplant met rechtopstaande, vaak vertakte stengels.',
      height: 'Meestal 60-150 cm.',
      leaves: 'Lange, smalle bladeren staan tegenover elkaar of in kransen en zitten zonder bladsteel aan de stengel.',
      flower: 'Paarsroze bloemen vormen lange, opvallende aren aan de stengeltop.',
      habitat: 'Sloten, moerassen, natte graslanden en oevers.',
      flowering: 'Juni-september.',
      distribution: 'Wijdverspreid in Nederland langs natte standplaatsen.',
      rarity: 'Algemeen.',
      lookalikes: 'Andere oeverplanten met roze bloemen; de lange bloeiaren en smalle tegenoverstaande bladeren zijn kenmerkend.',
      ecosystemRole: 'Bloemen leveren nectar en stuifmeel aan bijen, vlinders en zweefvliegen.',
      fact: 'De plant kan op geschikte oevers dichte pollen vormen.',
      story: 'De lange paarse bloeiaren kleuren in de zomer natte oevers en moerassen.',
      edibility: 'Niet als voedsel aanbevolen; eet geen wilde plant zonder zekere determinatie.',
      medicinalUse: 'Traditioneel als looistofrijke plant genoemd; geen zelfmedicatie of onbewezen toepassing.',
      history: 'Grote kattenstaart is al lang een herkenbare oeverplant en wordt ook als tuinplant aangeplant.'
    }, [
      'Lange aren met veel paarsroze bloemen.',
      'Smalle bladeren zitten tegenover elkaar of in kransen aan de stengel.',
      'Hoge, stevige plant van natte oevers en moerassen.'
    ], ['purple loosestrife']),

    createPlant('knopig-helmkruid', 'Knopig helmkruid', 'Scrophularia nodosa', {
      family: 'Helmkruidfamilie (Scrophulariaceae)',
      growthForm: 'Overblijvende rechtopstaande plant met knolvormige worteluitlopers.',
      height: '40-120 cm.',
      leaves: 'Gegolfde, grof gezaagde tegenoverstaande bladeren met driehoekige voet.',
      flower: 'Bruinrode, buikige buisbloemen in los vertakte eindstandige pluimen.',
      habitat: 'Vochtige bossen, hagen, ruigten en langs water.',
      flowering: 'Juni-september.',
      distribution: 'Wijdverspreid, maar plaatselijk in Nederland.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Vroege helmkruid heeft meer rondachtige, minder scherpe tandjes aan de bladeren.',
      ecosystemRole: 'Bloemen worden vooral door wespen bezocht.',
      fact: 'De knoopachtige verdikkingen aan de wortelstok geven deze soort zijn Nederlandse naam.',
      story: 'De donkerbruine bloemen zijn voor veel insecten weinig opvallend, maar vormen voedsel voor wespen.',
      edibility: 'Niet eetbaar; kan schadelijk zijn en mag niet als wilde groente worden gebruikt.',
      medicinalUse: 'Historisch uitwendig gebruikt, maar niet veilig voor zelfmedicatie en onvoldoende bewezen.',
      history: 'De soort stond vroeger in kruidboeken als plant tegen zwellingen.'
    }, [
      'Vierkantige, rechtopstaande stengel.',
      'Tegenoverstaande bladeren met gezaagde rand.',
      'Donkergroen-bruinrode buisbloemen in losse pluimen.'
    ], ['figwort', 'knopig helmkruid']),

    createPlant('muurleeuwenbek', 'Muurleeuwenbek', 'Cymbalaria muralis', {
      family: 'Weegbreefamilie (Plantaginaceae)',
      growthForm: 'Spreidende, neerliggende of hangende wintergroene meerjarige.',
      height: 'Stengels 10-40 cm lang.',
      leaves: 'Ronde tot niervormige, 5-7-lobbige bladeren aan lange bladstelen.',
      flower: 'Paarsblauwe leeuwenbekbloemen met gele keel en een korte spoor.',
      habitat: 'Muren, voegen, puin en stenige plekken.',
      flowering: 'April-november.',
      distribution: 'Algemeen in stedelijke gebieden en langs oude muren.',
      rarity: 'Algemeen als verwilderde sierplant.',
      lookalikes: 'Andere rotplantjes; de niervormige, gelobde bladeren en spoorbloem zijn typisch.',
      ecosystemRole: 'Bloeidracht voor bijen in stedelijke omgevingen.',
      fact: 'Na de bestuiving buigen bloemstelen zich naar donkere muurvoegen.',
      story: 'De plant groeit vaak uit oude scheuren in baksteen en kalksteen.',
      edibility: 'Niet voor voedselgebruik aanbevolen; het is primair een verwilderde sierplant.',
      medicinalUse: 'Geen gevestigde veilige medicinale toepassing bekend.',
      history: 'Waarschijnlijk uit Zuid-Europa meegekomen en in Nederland verwilderd op muren.'
    }, [
      'Ronde tot niervormige, gelobde bladeren.',
      'Paarsblauwe bloemen met gele keel.',
      'Hangende of spreidende stengels in muurscheuren.'
    ], ['ivy-leaved toadflax', 'muurleeuwenbek']),

    createPlant('basandoorn', 'Basandoorn', 'Stachys palustris', {
      family: 'Lipbloemenfamilie (Lamiaceae)',
      growthForm: 'Overblijvende, rechtopstaande plant met ondergrondse uitlopers.',
      height: 'Meestal 30-100 cm.',
      leaves: 'Lange, smalle, tegenoverstaande bladeren met een gezaagde rand; stengel en bladeren zijn vaak behaard.',
      flower: 'Roze tot paarsrode lipbloemen staan in kransen langs de stengeltop.',
      habitat: 'Natte graslanden, slootkanten, moerassen en voedselrijke oevers.',
      flowering: 'Juni-september.',
      distribution: 'Wijdverspreid in Nederland op vochtige standplaatsen.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Andere lipbloemen; de smalle bladeren, behaarde stengel en natte groeiplaats helpen bij herkenning.',
      ecosystemRole: 'Bloemen worden bezocht door hommels en andere insecten.',
      fact: 'De ondergrondse uitlopers dragen kleine knolletjes.',
      story: 'Basandoorn groeit vaak in dichte pollen langs natte akkers en sloten.',
      edibility: 'Niet als voedsel aanbevolen; gebruik geen wilde plant zonder zekere determinatie.',
      medicinalUse: 'Historisch gebruik is beschreven, maar niet zelf medicinaal toepassen.',
      history: 'De soort werd vroeger ook wondkruid genoemd; de naam verwijst naar traditioneel gebruik.'
    }, [
      'Roze tot paarse lipbloemen staan in kransen aan de stengeltop.',
      'Smalle, gezaagde bladeren staan tegenover elkaar.',
      'De behaarde plant groeit op natte grond en heeft ondergrondse uitlopers.'
    ], ['marsh woundwort']),

    createPlant('vogelwikke', 'Vogelwikke', 'Vicia cracca', {
      family: 'Vlinderbloemenfamilie (Fabaceae)',
      growthForm: 'Overblijvende klimmende of liggende plant met rankjes.',
      height: '30-150 cm lang.',
      leaves: 'Geveerd met 6-15 paar smalle blaadjes en een vaak gevorkte eindrank.',
      flower: 'Dichte trossen van blauwviolette vlinderbloemen aan lange stengels.',
      habitat: 'Berm, heg, grasland, akker en bosrand.',
      flowering: 'Mei-september.',
      distribution: 'Wijdverspreid en algemeen in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Behaarde wikke heeft zwaarder behaarde bladeren en vaak kortere trossen.',
      ecosystemRole: 'Voedingsplant voor vlinders en honingbijen; wortelknolletjes verhogen bodemstikstof.',
      fact: 'Vogelwikke rankt met bladtoppen om takken en gras.',
      story: 'Dichte lila bloemtrossen maken het een opvallende binkrachtige bermplant.',
      edibility: 'Zaden niet rauw eten; voedselkwaliteit verschilt en verwarring met giftige erwtenfamilieleden is niet goed.',
      medicinalUse: 'Geen goed onderbouwde medicinale toepassing.',
      history: 'Door zijn binding met stikstof werd het vroeger samen met akkergewassen gewaardeerd.'
    }, [
      'Lange trosjes van blauwviolette vlinderbloemen.',
      'Geveerde bladeren met rank aan het uiteinde.',
      'Spreidende, klimmende stengels.'
    ], ['tufted vetch', 'vogelwikke']),

    createPlant('luzerne', 'Luzerne', 'Medicago sativa', {
      family: 'Vlinderbloemenfamilie (Fabaceae)',
      growthForm: 'Overblijvend, vertakt kruid met diep wortelend wortelstelsel.',
      height: '30-100 cm.',
      leaves: 'Drietallig samengesteld met langwerpige blaadjes en een spitse middennerf.',
      flower: 'Paarsblauwe vlinderbloemen in ovale tot cilindrische trosjes.',
      habitat: 'Droge zanderige akkers, bermen, wegkanten en graslanden.',
      flowering: 'Mei-september.',
      distribution: 'Plaatselijk aangeplant en verwilderd; vooral in droge en warme gebieden.',
      rarity: 'Vrij algemeen op geschikte plekken.',
      lookalikes: 'Witte klaver heeft witte bloemhoofdjes en anders gevormde vruchten.',
      ecosystemRole: 'Voedingsplant voor bijen en vlinders; verbetert bodemstikstof.',
      fact: 'De vruchten vormen spiraalsgewijs gedraaide peulen.',
      story: 'Luzerne is al duizenden jaren een belangrijk veevoer.',
      edibility: 'Jonge scheuten en zaden worden als voeding genoemd, maar rauwe luzerne kan zweetstoffen bevatten; niet als plasvoer verzamelen.',
      medicinalUse: 'Extracten zijn niet aangetoond als veilig of effectief voor zelfbehandeling en kunnen interacties hebben.',
      history: 'De soort werd waarschijnlijk in Perzië gedomesticeerd en later over Europa als veevoer verspreid.'
    }, [
      'Drietallige bladeren met langwerpige blaadjes.',
      'Paarsblauwe vlinderbloemen in trosjes.',
      'Verenigde peulen die spiraalsgewijs gedraaid zijn.'
    ], ['alfalfa', 'luzerne']),

    createPlant('bernagie', 'Bernagie', 'Borago officinalis', {
      family: 'Ruwbladigenfamilie (Boraginaceae)',
      growthForm: 'Eenjarige, rechtopstaande plant met ruw behaarde stengels.',
      height: '30-80 cm.',
      leaves: 'Breed, eirond tot elliptisch, ruw en borstelharig.',
      flower: 'Stervormig blauw met zwarte meeldraden in hangende bloemtrossen.',
      habitat: 'Tuinen, moestuinen en half-open verstoorde grond.',
      flowering: 'Mei-september.',
      distribution: 'Verwilderd en plaatselijk algemeen in tuinen en akkers.',
      rarity: 'Niet in het wild algemeen; vaak verwilderd.',
      lookalikes: 'Slangenkruid heeft kleinere, buisachtige bloemen en geen stervormige blauwe bloem.',
      ecosystemRole: 'Rijke nectarbron voor bijen en andere bestuivers.',
      fact: 'De bloemen draaien bij openging naar de zon en worden door bestuivers bezocht.',
      story: 'Bernagie werd vroeger in limonade en als sierplant gebruikt.',
      edibility: 'Jonge bloemen en bladeren worden soms als siertoevoeging gebruikt, maar niet onbeperkt eten; olie kan schadelijke alkaloïden bevatten.',
      medicinalUse: 'Bernagieolie wordt besproken voor huid en pijnklachten, maar alkaloïden en een beperkt bewijsprofiel maken zelfgebruik riskant.',
      history: 'De soort kwam uit het Middellandse Zeegebied en werd al eeuwen als kruid geteeld.'
    }, [
      'Stervormige blauwe bloemen met donkere meeldraden.',
      'Ruwe, borstelige stengel en bladeren.',
      'Hangende knopjes die zich later openen.'
    ], ['borage', 'bernagie']),

    createPlant('maartviooltje', 'Maartviooltje', 'Viola odorata', {
      family: 'Viooltjesfamilie (Violaceae)',
      growthForm: 'Laagblijvende overblijvende plant met uitlopers.',
      height: '5-15 cm.',
      leaves: 'Hartvormig, breed en behaard, in een lage rozet.',
      flower: 'Paarsblauw, zelden wit of roze, sterk geurig met korte spoor.',
      habitat: 'Beschaduwde bossen, heggen, gazons en oude tuinen.',
      flowering: 'Februari-april.',
      distribution: 'Lokaal algemeen in Midden- en Zuid-Nederland.',
      rarity: 'Niet zeldzaam, maar plaatselijk afnemend.',
      lookalikes: 'Hondsviooltje heeft meestal smaller, langer hartvormig blad en minder geur.',
      ecosystemRole: 'Vroege nectarbron en voedselplant voor rupsen van parelmoervlinders.',
      fact: 'De bloemen verspreiden hun zaden deels via mieren.',
      story: 'Het zachte voorjaar geurtje maakte maartviooltje een populaire tuinviool.',
      edibility: 'Bloemen kunnen in kleine hoeveelheden worden gebruikt als decoratie; bladeren en wortels niet zelf verzamelen en gebruiken.',
      medicinalUse: 'Traditioneel gebruikt voor hoestklachten, maar niet aangetoond als veilige zelfbehandeling.',
      history: 'Sinds de oudheid is het geurende viooltje een symbool van vroege lente.'
    }, [
      'Hartvormige bladeren in lage rozet.',
      'Sterk geurende violette bloemen in het vroege voorjaar.',
      'Korte spoor onderaan de bloem.'
    ], ['sweet violet', 'maart viooltje']),

    createPlant('hondsviooltje', 'Hondsviooltje', 'Viola canina', {
      family: 'Viooltjesfamilie (Violaceae)',
      growthForm: 'Overblijvend kruidenplantje zonder geur, met korte opgaande stengels.',
      height: '5-25 cm.',
      leaves: 'Hartvormig tot langwerpig-hartvormig, met duidelijke tandjes.',
      flower: 'Bleek tot donkerblauw met een witachtige keel en korte spoor.',
      habitat: 'Heide, duin, zandgrasland en open bos.',
      flowering: 'April-juli.',
      distribution: 'Plaatselijk in Nederland op zure of kalkarme droge zandgrond.',
      rarity: 'Vrij zeldzaam en achteruitgaand op sommige locaties.',
      lookalikes: 'Driekleurig viooltje heeft gele of witgele onderlip; maartviooltje is geurig en heeft uitlopers.',
      ecosystemRole: 'Voedselplant voor rupsen en een nectarbron voor kleine insecten.',
      fact: 'Deze soort heeft meestal geen duidelijke bloemgeur.',
      story: 'De naam hondsviooltje is historisch een aanduiding voor minder fraai geurige viooltjes.',
      edibility: 'Niet als wilde groente of geneeskruid gebruiken; determinatie en veiligheid zijn niet gegarandeerd.',
      medicinalUse: 'Geen goed onderbouwde of veilige toepassing voor zelfmedicatie.',
      history: 'Viooltjes werden eeuwenlang onderscheiden in geurende, etbare en wilde soorten.'
    }, [
      'Hartvormige bladeren zonder spiraalsgewijze uitlopers.',
      'Blauwe bloemen met witte keel.',
      'Meestal geurloze bloemen.'
    ], ['heath dog violet', 'hondsviooltje']),

    createPlant('moerasvergeet-mij-nietje', 'Moerasvergeet-mij-nietje', 'Myosotis scorpioides', {
      family: 'Ruwbladigenfamilie (Boraginaceae)',
      growthForm: 'Overblijvende water- of oeverplant met opgaande of liggende stengels.',
      height: '15-60 cm.',
      leaves: 'Langwerpig, zacht behaard en onbehaard aan de bovenzijde; onderste bladeren vaak groter.',
      flower: 'Hemelblauw met gele of witte oog, in losse opgerolde trossen.',
      habitat: 'Zwak stromend water, moeras, sloot en natte oevers.',
      flowering: 'Mei-oktober.',
      distribution: 'Lokaal algemeen in Nederland.',
      rarity: 'Niet zeldzaam op natte standplaatsen.',
      lookalikes: 'Akkervergeet-mij-nietje groeit droger en heeft vaak korter, grijzer behaarde bladeren.',
      ecosystemRole: 'Nectarplant langs oevers; blad en wortel bieden structuur in natte zones.',
      fact: 'De bloemen vouwen bij openen in een typische schorpioenstaartachtige bloemtros.',
      story: 'Het heldere blauwe oog is een herkenbaar baken langs sloten.',
      edibility: 'Niet als eten gebruiken: er is geen veilige, gangbare voedseltoepassing.',
      medicinalUse: 'Geen goed bewezen medicinale werking; niet voor zelfmedicatie.',
      history: 'De naam vergeet-mij-nietje gaat terug op verhalen over trouw en blijvende herinnering.'
    }, [
      'Heldere blauwe bloemen met geel-wit oog.',
      'Langwerpige bladeren aan vochtige of natte stengels.',
      'Bloemtrossen rollen zich aan het eind op.'
    ], ['water forget-me-not', 'moerasvergeet-mij-nietje']),

    createPlant('overblijvende-ossentong', 'Overblijvende ossentong', 'Pentaglottis sempervirens', {
      family: 'Ruwbladigenfamilie (Boraginaceae)',
      growthForm: 'Overblijvende, fors behaarde plant met dikke wortelstokken.',
      height: '30-100 cm.',
      leaves: 'Groot, breed en langwerpig, ruw, borstelharig, met duidelijk spitse top.',
      flower: 'Felblauwe buisbloemen met wit oog in losse vertakte trossen.',
      habitat: 'Beschaduwde tuinen, heggen, bermen en ruigten.',
      flowering: 'April-juni.',
      distribution: 'Plaatselijk verwilderd in Nederland.',
      rarity: 'Vrij zeldzaam buiten tuinen.',
      lookalikes: 'Gewone vergeet-mij-niet heeft veel kleinere bladeren en bloemen.',
      ecosystemRole: 'Vroege nectarbron voor bijen en hommels.',
      fact: 'Na de bloei verschijnen sterk genervde nootjes.',
      story: 'De soort ontsnapte uit tuinen en blijft op beschutte plekken als bodembedekking staan.',
      edibility: 'Niet eten; ruwbladigen kunnen irriterende stoffen bevatten en deze soort is niet als wilde groente bewezen veilig.',
      medicinalUse: 'Geen goed onderbouwde medicinale toepassing voor zelfzorg.',
      history: 'De naam ossentong verwijst naar de ruwe, tongvormige bladeren.'
    }, [
      'Felblauwe bloemen met wit oog.',
      'Grote, ruwe bladeren met borstelharen.',
      'Fors vertakte, overblijvende stengels.'
    ], ['evergreen alkanet', 'overblijvende ossentong']),

    createPlant('slangenkruid', 'Slangenkruid', 'Echium vulgare', {
      family: 'Ruwbladigenfamilie (Boraginaceae)',
      growthForm: 'Tweejarige tot kortlevende overblijvend bloeier met ruwe beharing.',
      height: '30-90 cm.',
      leaves: 'Langwerpig lancetvormig, ruw behaard en aan de stengel bijna zittend.',
      flower: 'Trouwblauwe buisbloemen met opvallende uitstaande meeldraden.',
      habitat: 'Zandige, kalkrijke, open grond, duinen en bermen.',
      flowering: 'Mei-september.',
      distribution: 'Lokaal algemeen op zand- en kalkbodems.',
      rarity: 'Vrij algemeen op geschikte droge grond.',
      lookalikes: 'Overblijvende ossentong heeft grotere, brede bladeren en witte bloemogen.',
      ecosystemRole: 'Belangrijke nectarbron voor bijen, hommels en andere bestuivers.',
      fact: 'De bloemen kunnen binnen een bloemtros van roze of rood naar blauw verkleuren.',
      story: 'Een oude volksnaam verbond de plant met de bestrijding van slangenbeten.',
      edibility: 'Niet voor consumptie; de soort kan pyrrolizidine-alkaloïden bevatten die de lever kunnen schaden.',
      medicinalUse: 'Historisch gebruikt, maar niet veilig voor zelfmedicatie door onbruikbare alkaloïden en beperkte klinische waarde.',
      history: 'De oude naam sloot aan bij mythen over genezing na slangenbeten.'
    }, [
      'Felblauwe bloemen met lang uitstaande meeldraden.',
      'Ruwe, borstelige stengel en bladeren.',
      'Tweejarige rechtopstaande bloeier op open zand.'
    ], ['viper’s bugloss', 'slangenkruid']),

    createPlant('kruipend-zenegroen', 'Kruipend zenegroen', 'Ajuga reptans', {
      family: 'Lipbloemenfamilie (Lamiaceae)',
      growthForm: 'Overblijvende kruipplant met lange bovengrondse uitlopers.',
      height: '10-30 cm.',
      leaves: 'Donker groen, omgekeerd eirond en licht gekarteld, vaak in rozetten.',
      flower: 'Blauwpaars, lipvormig, in dichte kransen rond de stengel.',
      habitat: 'Vochtige graslanden, loofbos, bosrand en natte tuinen.',
      flowering: 'April-juni.',
      distribution: 'Algemeen in Nederland op vochtige, voedselrijke grond.',
      rarity: 'Algemeen.',
      lookalikes: 'Hondsdraf heeft sterk ingesneden, niervormige bladeren en meer liggende groei.',
      ecosystemRole: 'Vroege nectarbron voor hommels en andere bijen.',
      fact: 'De bovengrondse uitlopers vormen snel grote bodembevattende matten.',
      story: 'Variëteiten met paars of bonte bladeren worden veel in tuinen gebruikt.',
      edibility: 'Niet voor wilde voeding gebruiken; eetbaarheid is niet goed bewezen en medicinale varianten zijn niet veilig.',
      medicinalUse: 'Traditioneel als wond- en bloedstelpend kruid genoemd, maar niet voor zelfbehandeling.',
      history: 'De naam zenegroen komt uit de oude kruidkunde, waar het bij verwondingen werd gebruikt.'
    }, [
      'Blauwpaars lipbloemen in kransen.',
      'Donker glanzende bladeren in lage rozetten.',
      'Lange kruipende uitlopers.'
    ], ['bugle', 'kruipend zenegroen']),

    createPlant('blauw-glidkruid', 'Blauw glidkruid', 'Scutellaria galericulata', {
      family: 'Lipbloemenfamilie (Lamiaceae)',
      growthForm: 'Overblijvende, rechtopstaande plant met vierkante stengels.',
      height: 'Meestal 15-60 cm.',
      leaves: 'Tegenoverstaande, eironde tot lancetvormige bladeren met een gezaagde rand.',
      flower: 'Blauwe tot violetblauwe lipbloemen groeien afzonderlijk of paarsgewijs in de bladoksels.',
      habitat: 'Moerassen, natte oevers, veenmoerassen en slootkanten.',
      flowering: 'Juni-september.',
      distribution: 'Verspreid in Nederland op natte standplaatsen.',
      rarity: 'Plaatselijk algemeen, maar afhankelijk van geschikte natte groeiplaatsen.',
      lookalikes: 'Andere glidkruiden; de blauwe okselstandige bloemen en moerashabitat zijn kenmerkend.',
      ecosystemRole: 'De bloemen bieden nectar aan insecten.',
      fact: 'De kelk vormt na de bloei een herkenbaar helmachtig kapje rond de vrucht.',
      story: 'Blauw glidkruid groeit vaak tussen hoge oeverplanten langs stilstaand water.',
      edibility: 'Niet als voedsel aanbevolen; eet geen wilde plant zonder zekere determinatie.',
      medicinalUse: 'Traditioneel gebruik is beschreven, maar de plant niet zelf medicinaal toepassen.',
      history: 'De naam glidkruid verwijst naar het helmachtige kelkje dat de vrucht omsluit.'
    }, [
      'Blauwe tot violetblauwe lipbloemen staan in de bladoksels.',
      'Tegenoverstaande bladeren hebben een gezaagde rand.',
      'De plant groeit op natte oevers en in moerassen.'
    ], ['common skullcap']),

    createPlant('hondsdraf', 'Hondsdraf', 'Glechoma hederacea', {
      family: 'Lipbloemenfamilie (Lamiaceae)',
      growthForm: 'Overblijvende kruipende plant met wortelende stengelknoeien.',
      height: '10-30 cm; stengels langer liggend.',
      leaves: 'Nier- tot hartvormig, gekarteld en tegenoverstaand.',
      flower: 'Lichtblauw tot paarsblauwe lipbloemen in kransen in bladoksels.',
      habitat: 'Gazons, bosranden, wegbermen, heggen en schaduwrijke tuinen.',
      flowering: 'Maart-mei.',
      distribution: 'Wijdverspreid en algemeen in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Wilde eikvaren en andere bodembedekkers verschillen via vierkante stengel en lipbloemen.',
      ecosystemRole: 'Vroege nectarbron voor bijen en hommels.',
      fact: 'Bij kneuzing geeft het blad een scherpe muntachtige geur.',
      story: 'De soort wordt ook aardsmannetje genoemd vanwege zijn lage kruipende vorm.',
      edibility: 'Wordt historisch als kruid genoemd, maar jonge bladeren kunnen bitter en sterk ruiken; niet onbeperkt eten.',
      medicinalUse: 'Traditioneel bij hoest en maagklachten gebruikt, maar onvoldoende veilig en klinisch bewezen.',
      history: 'Hondsdraf werd vroeger toegevoegd aan bier als kruidenstof voordat hop gangbaar werd.'
    }, [
      'Ronde of niervormige, gekartelde bladeren.',
      'Vierkante kruipende stengel.',
      'Blauwe lipbloemen in bladoksels.'
    ], ['ground-ivy', 'hondsdraf']),

    createPlant('gewone-brunel', 'Gewone brunel', 'Prunella vulgaris', {
      family: 'Lipbloemenfamilie (Lamiaceae)',
      growthForm: 'Laagblijvende overblijvende kruip- en opstijgplant.',
      height: '10-30 cm.',
      leaves: 'Eirond tot langwerpig, tegenoverstaand en zwak getand.',
      flower: 'Paarsblauwe lipbloemen in een compacte aar met breedovale dekbladeren.',
      habitat: 'Mager grasland, bermen, gazons en vochtige open plekken.',
      flowering: 'Juni-september.',
      distribution: 'Wijdverspreid en vrij algemeen in Nederland.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Grote brunel heeft grotere bloemen en vaker langere, lancetvormige bladeren.',
      ecosystemRole: 'Voedingsbron voor bijen, hommels en andere insecten.',
      fact: 'De soort kan door wortelstokken dichte pollen vormen.',
      story: 'De compacte paarse bloemen hebben een lange bloeiperiode in graslanden.',
      edibility: 'Jonge bladeren worden soms als kruid genoemd, maar niet als algemene wilde groente aanbevolen.',
      medicinalUse: 'Traditioneel als wond- en keelmiddel gebruikt; bewijs is beperkt en zelfmedicatie wordt niet aanbevolen.',
      history: 'Brunel werd lang gebruikt in Europese kruidboeken onder de naam zelfheler.'
    }, [
      'Compacte aar met paarsblauwe lipbloemen.',
      'Breedovale, vaak getande dekbladeren.',
      'Vierkante, lage tot opstijgende stengels.'
    ], ['self-heal', 'gewone brunel']),

    createPlant('bitterzoet', 'Bitterzoet', 'Solanum dulcamara', {
      family: 'Nachtschadefamilie (Solanaceae)',
      growthForm: 'Klim- en spreidstruik met vaak vertakte houtige stengels.',
      height: '1-3 m lang.',
      leaves: 'Langwerpig tot hartvormig; hogere bladeren vaak drie-lobbig.',
      flower: 'Stervormig paars met opvallende gele meeldradenkolom.',
      habitat: 'Oevers, natte bossen, struwelen en moerassige plekken.',
      flowering: 'Mei-september.',
      distribution: 'Wijdverspreid en vrij algemeen in Nederland.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Nachtschade heeft witte stervormige bloemen en bessen die anders gekleurd zijn.',
      ecosystemRole: 'Bessen voeden vogels; bloemen leveren stuifmeel aan insecten.',
      fact: 'Rode bessen verschijnen na een lange bloeiperiode.',
      story: 'De naam bitterzoet verwijst naar de eerst bittere, later zoete smaak van hout, die niet veilig is om te proeven.',
      edibility: 'Giftig. Alle delen kunnen aanleiding geven tot ernstige Solanum-vergiftiging; niet eten.',
      medicinalUse: 'Historisch gebruikt, maar niet veilig voor zelfmedicatie; kan giftige glycoalkaloïden bevatten.',
      history: 'De plant is in oudere kruidkundigen beschreven als sterk werkend medicijn, wat onveilig gebruik bevorderde.'
    }, [
      'Stervormige paarse bloemen met gele meeldraden.',
      'Twijgen kunnen klimmen of spreiden.',
      'Bloemen worden gevolgd door helderrode bessen.'
    ], ['bittersweet nightshade', 'bitterzoet']),

    createPlant('gewone-ereprijs', 'Gewone ereprijs', 'Veronica chamaedrys', {
      family: 'Weegbreefamilie (Plantaginaceae)',
      growthForm: 'Overblijvend, liggend tot opstijgend kruidenplantje.',
      height: '10-40 cm.',
      leaves: 'Eirond tot hartvormig, gesteeld, gekarteld en tegenoverstaand.',
      flower: 'Heldere blauwe bloemen met witte of lichtblauwe kroon en wit oog.',
      habitat: 'Berm, grasland, bosrand, heg en open weilanden.',
      flowering: 'April-juni.',
      distribution: 'Wijdverspreid en algemeen in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Grote ereprijs heeft grotere bladeren en doorgaans langere bloemstengel; andere ereprijzen hebben verschillende vruchtvorm.',
      ecosystemRole: 'Vroege nectarbron voor bijen en bestuivers.',
      fact: 'De twee lange rijtjes bloemen maken de soort bijzonder helderblauw in bermen.',
      story: 'De vierlobbige blauwe bloem werd vroeger “groot ogen” genoemd.',
      edibility: 'Jonge bladeren worden soms als kruid genoemd, maar niet als gewone wilde groente aanbevolen.',
      medicinalUse: 'Historisch als thee gebruikt, maar geen aangetoond veilig medicijn voor zelfzorg.',
      history: 'Ereprijzen zijn lange tijd als milde kruiden in volksgeneeskunde genoemd.'
    }, [
      'Heldere blauwe bloemen met een donker ogeffect.',
      'Tegenoverstaande, gekartelde bladeren.',
      'Liggende of opstijgende, dunbehaarde stengel.'
    ], ['germander speedwell', 'gewone ereprijs']),

    createPlant('grote-ereprijs', 'Grote ereprijs', 'Veronica teucrium', {
      family: 'Weegbreefamilie (Plantaginaceae)',
      growthForm: 'Overblijvend, opstijgend kruidenplantje met stevige stengels.',
      height: '20-60 cm.',
      leaves: 'Langwerpig tot lancetvormig, grof gezaagd en vrijwel zittend.',
      flower: 'Diepblauwe bloemen in lange, rechtopstaande trossen.',
      habitat: 'Droge kalkrijke graslanden, bermen en open bosrand.',
      flowering: 'Mei-juli.',
      distribution: 'Zeer plaatselijk in Zuid-Limburg en langs het rivierengebied.',
      rarity: 'Zeldzaam in Nederland.',
      lookalikes: 'Gewone ereprijs heeft kleinere bloemen en meer behaarde bladeren.',
      ecosystemRole: 'Nectarbron voor bijen en bestuivende insecten op kalkgrasland.',
      fact: 'De lange trossen kunnen in één struik tientallen bloemen dragen.',
      story: 'De soort is in Nederland vooral van kalkrijke hellingen en kliffen bekend.',
      edibility: 'Niet als wilde groente gebruiken; een eetbare status is niet vastgesteld.',
      medicinalUse: 'Geen goed bewezen medicinale toepassing voor zelfzorg.',
      history: 'Veronica-soorten werden eeuwenlang verzameld als decoratief kruid; de soort bleef grotendeels in natuurgrasland.'
    }, [
      'Lange rechtopstaande trossen diepblauwe bloemen.',
      'Grof gezaagde, langwerpige bladeren.',
      'Rechtopstaande stevige stengel.'
    ], ['large speedwell', 'grote ereprijs']),

    createPlant('beekpunge', 'Beekpunge', 'Veronica beccabunga', {
      family: 'Weegbreefamilie (Plantaginaceae)',
      growthForm: 'Overblijvend water- of oeverplant met kruipende wortelende stengels.',
      height: '10-60 cm.',
      leaves: 'Dikke, leerachtige, omgekeerd eironde bladeren op korte bladstelen.',
      flower: 'Kleine heldere blauwe bloemen in trossen boven in bladoksels.',
      habitat: 'Onbevroren sloten, beken, natte oevers en moerassen.',
      flowering: 'Mei-september.',
      distribution: 'Wijdverspreid en vrij algemeen in Nederland.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Watervergeet-mij-nietje heeft kleinere blauwe bloemen en zachtere, langwerpige bladeren.',
      ecosystemRole: 'Beschermt oevergronden en biedt nectar aan insecten.',
      fact: 'De stevige bladeren staan vaak deels onder water.',
      story: 'De soort groeit waar schoon, stromend water de bodem vochtig houdt.',
      edibility: 'Historisch in salade gegeten, maar alleen uit onbesmet schoon water; moderne voedselveiligheid is niet verzekerd.',
      medicinalUse: 'Traditioneel als moes- en wintergroente genoemd, niet als medicijn; geen bewezen zelfzorgwerking.',
      history: 'Beekpunge stond vroeger bekend als lentekruid langs stromend water.'
    }, [
      'Dikke, glanzende tegenoverstaande bladeren.',
      'Lichte blauwe bloemtrossen in de bladoksels.',
      'Kruipende en wortelende stengels langs water.'
    ], ['brooklime', 'beekpunge']),

    createPlant('zandblauwtje', 'Zandblauwtje', 'Jasione montana', {
      family: 'Klokjesfamilie (Campanulaceae)',
      growthForm: 'Eenjarige of tweejarige plant met basale bladrozet en vertakte stengels.',
      height: '10-50 cm.',
      leaves: 'Langwerpig en gegolfd aan de stengel; onderste bladeren in een rozet.',
      flower: 'Blauwe, stervormige bloemen in compacte bolvormige hoofdjes.',
      habitat: 'Droge zandgrond, heide, duinrand en open bos.',
      flowering: 'Juni-september.',
      distribution: 'Plaatselijk in zandgebieden van Nederland.',
      rarity: 'Niet overal algemeen; sterk lokaal in geschikte zandduinen.',
      lookalikes: 'Blauwe knoop heeft eveneens ronde bloemhoofdjes maar geen fijne klokvormige korrels.',
      ecosystemRole: 'Nectarbron op droge zandbloeilanden voor insecten.',
      fact: 'De bolronde bloemhoofdjes bestaan uit tientallen afzonderlijke, kleine bloemen.',
      story: 'Zandblauwtje leeft op warme, open zandlandschappen en verdraagt schaarse grond.',
      edibility: 'Geen gangbare eetbare plant; niet verzamelen voor consumptie.',
      medicinalUse: 'Geen betrouwbare medicinale toepassing bekend.',
      history: 'De soort werd lang beschouwd als karakteristiek element van Europese zandgebieden.'
    }, [
      'Bolvormige, blauwe bloemhoofdjes.',
      'Lange stengels zonder duidelijke brede bladeren.',
      'Gegolfde onderste bladeren in een rozet.'
    ], ['sheep’s-bit', 'zandblauwtje']),

    createPlant('grote-kaardenbol', 'Grote kaardenbol', 'Dipsacus fullonum', {
      family: 'Kaardenbolfamilie (Caprifoliaceae)',
      growthForm: 'Tweejarige, forse plant met een lange stekelige stengel.',
      height: '1-2,5 m.',
      leaves: 'Tegenoverstaand, zelden gesteeld en soms aan de steel gegroeid.',
      flower: 'Bolvormig hoofdje van kleine lila bloemen omgeven door lange stekelige schutbladen.',
      habitat: 'Vochtige, voedselrijke bermen, weilanden, oevers en wegkanten.',
      flowering: 'Juli-september.',
      distribution: 'Inheems of verwilderd; plaatselijk in Nederland.',
      rarity: 'Vrij zeldzaam tot plaatselijk vrij algemeen.',
      lookalikes: 'Gekroesde kaardenbol heeft gekroesde bladranden en minder rechtopstaande schutbladen.',
      ecosystemRole: 'Biedt nectar aan bijen en zaden aan vogels.',
      fact: 'Bijen leggen in het water in de bladoksels niet per ongeluk; sommige worden erin aangetrokken.',
      story: 'Kaardenbolle-hoofdjes werden traditioneel gebruikt om wol op te ruigen.',
      edibility: 'Niet als voedsel gebruiken; scherpe stekels en onzekere eetbaarheid maken plukken onpraktisch.',
      medicinalUse: 'Historisch als eauze plant genoemd, maar onvoldoende bewezen en niet voor zelfmedicatie.',
      history: 'Gedroogde bloemhoofdjes werden in de textielindustrie gebruikt om wol te kaarden.'
    }, [
      'Grote bolvormige bloemhoofdjes.',
      'Lange, stevige stengel met stekels.',
      'Grote tegenoverstaande bladeren.'
    ], ['teasel', 'grote kaardenbol']),

    createPlant('grasklokje', 'Grasklokje', 'Campanula rotundifolia', {
      family: 'Klokjesfamilie (Campanulaceae)',
      growthForm: 'Overblijvend grasachtig kruidenplantje met dunne rechtopgaande stengels.',
      height: '15-50 cm.',
      leaves: 'Ronde basale bladeren, smalle lijnvormige stengelbladeren.',
      flower: 'Blauwe, hangende klokvormige bloemen aan dunne stengels.',
      habitat: 'Mager grasland, heide, duinen, zanderige bermen en open bos.',
      flowering: 'Juni-september.',
      distribution: 'Vrij algemeen op droge zandgrond in Nederland.',
      rarity: 'Niet zeldzaam; lokaal achteruitgaand door verrijking.',
      lookalikes: 'Rondbladige klokjes vormen anders een dichte tros of hebben breder blad.',
      ecosystemRole: 'Nectar- en stuifmeelbron voor bijen en zweefvliegen.',
      fact: 'De grondbladeren verdwijnen vaak tijdens de bloei en zijn dus gemakkelijk te missen.',
      story: 'Zijn fijne stengels bewegen mee met de wind in droge graslanden.',
      edibility: 'Niet bekend als gangbare wilde groente; bloemen mogen niet als veilig voor consumptie worden aangenomen.',
      medicinalUse: 'Geen goed onderbouwde medicinale toepassing.',
      history: 'Het grasklokje is ook in siergrasland en tuinen als paleisnatuur gebruikt.'
    }, [
      'Blauwe hangende klokvormige bloemen.',
      'Ronde grondbladeren en smalle stengelbladeren.',
      'Dunne, rechtopstaande stengels.'
    ], ['harebell', 'grasklokje']),

    createPlant('wilde-cichorei', 'Wilde cichorei', 'Cichorium intybus', {
      family: 'Composietenfamilie (Asteraceae)',
      growthForm: 'Overblijvend, vertakt kruid met melksap en stevige wortel.',
      height: '30-120 cm.',
      leaves: 'Basaal ingesneden, bovenstengelbladeren smaller en grijsgroen.',
      flower: 'Heldere lichtblauwe lintbloemen in zittende hoofdjes langs de stengel.',
      habitat: 'Droge bermen, akkers, paden, ruigten en braakland.',
      flowering: 'Juli-september.',
      distribution: 'Plaatselijk algemeen in Nederland, vooral op droge voedselrijke grond.',
      rarity: 'Vrij algemeen, maar afnemend op verrijkte graslanden.',
      lookalikes: 'Ruwere borstelige stengels en blauwe lintbloemen; blauwe stengelloze radiëelbloem is anders.',
      ecosystemRole: 'Nectarbron voor bijen en vlinders; wortels voeden bodemmicroben.',
      fact: 'De bloemen openen vroeg en sluiten vaak al in de middag.',
      story: 'De wortel werd als koffievervanger gebruikt en ook gecultiveerd als witloof.',
      edibility: 'Bladeren en wortels worden gegeten, maar correcte determinatie en het vermijden van verontreinigde plekken blijven nodig.',
      medicinalUse: 'Traditioneel gebruikt voor spijsvertering en lever, maar klinisch bewijs is beperkt; geen vervanging voor behandeling.',
      history: 'De wortel is door de teelt van witloof en als koffievervanger bekend.'
    }, [
      'Heldere blauwe lintbloemen.',
      'Stevig vertakte stengel met melkachtig sap.',
      'Diep ingesneden grondbladeren.'
    ], ['chicory', 'wilde cichorei']),

    createPlant('korenbloem', 'Korenbloem', 'Centaurea cyanus', {
      family: 'Composietenfamilie (Asteraceae)',
      growthForm: 'Eenjarige, rechtopstaande plant met grijsgroene beharing.',
      height: '30-90 cm.',
      leaves: 'Smal lancetvormig tot lijnvormig, grijsgroen en behaard.',
      flower: 'Blauwe bloemhoofdjes met straalvormige steriele bloemetjes en donkere lintachtige schutbladen.',
      habitat: 'Akkerland, zandige zand- en kalkakkers, verwaaid braakland.',
      flowering: 'Mei-september.',
      distribution: 'Plaatselijk verwilderd en zeldzaam op akkers in Nederland.',
      rarity: 'Zeldzaam als akkeronkruid; vaker als wilde bloemzaai.',
      lookalikes: 'Andere blauwe composieten; de fijne bladeren en opvallende blauwe straalbloemen zijn kenmerkend.',
      ecosystemRole: 'Nectar en stuifmeel voor bijen, vlinders en andere insecten.',
      fact: 'Korenbloem bleek vroeger een zeldzame kleurstof en is tegenwoordig ook een akkeronkruid.',
      story: 'In graanvelden bloeide de korenbloem als symbool van kleurrijke akkers.',
      edibility: 'Bloemen worden soms als decoratie gebruikt, maar voedsel mag alleen zeker geïdentificeerd en schoon zijn.',
      medicinalUse: 'Traditioneel in oogdruppels genoemd, maar niet veilig voor zelfbereiding of toepassing.',
      history: 'De naam verwijst naar het voorkomen in graanvelden; de soort werd door onkruidbestrijding sterk zeldzamer.'
    }, [
      'Heldere blauwe bloemhoofdjes.',
      'Smalle grijsgroene bladeren.',
      'Eenjarig, rechtopstaand op akkergrond.'
    ], ['cornflower', 'korenbloem'])
  ]
};
