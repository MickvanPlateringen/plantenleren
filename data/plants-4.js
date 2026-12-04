import { createPlant } from './plants.js';

export const plantSet4 = {
  id: 'planten-4',
  name: 'Planten 4',
  species: [
    createPlant('schapenzuring', 'Schapenzuring', 'Rumex acetosella', {
      family: 'Duizendknoopfamilie (Polygonaceae)',
      growthForm: 'Kleine, overblijvende, uitlopende plant.',
      height: '10-40 cm.',
      leaves: 'Smalle, pijlpuntige grondbladeren en een gesteelde bladvoet.',
      flower: 'Trosse van kleine, roodachtige tot groenige bloemen.',
      habitat: 'Droge, schrale zand- en heidegrond.',
      flowering: 'April-augustus.',
      distribution: 'Wijdverspreid op droge zandbodems.',
      rarity: 'Algemeen.',
      lookalikes: 'Krulzuring heeft bredere, golvende bladeren.',
      ecosystemRole: 'Vormen bodembedekking en leveren voedsel voor enkele rupsen.',
      fact: 'Het pijlpuntige blad geeft de soort zijn Nederlandse naam.',
      history: 'Schapenzuring werd vanouds gezien op schrale heide- en zandgronden waar schapen graasden.',
      story: 'Schapenzuring wordt vaak aangetroffen waar weinig andere planten kunnen groeien.',
      edibility: 'De bladeren zijn zuur en kunnen in kleine hoeveelheden als specerij worden gebruikt. Door oxaalzuur is regelmatig eten niet aan te raden.',
      medicinalUse: 'Geen veilige of goed bewezen medicinale toepassing bekend.'
    }, [
      'Pijlpuntige bladeren.',
      'Kleine, roodachtige bloemtrossen.',
      'Groeit op schrale, droge grond.'
    ], ['sheep sorrel', 'sour grass']),

    createPlant('krulzuring', 'Krulzuring', 'Rumex crispus', {
      family: 'Duizendknoopfamilie (Polygonaceae)',
      growthForm: 'Robuuste, overblijvende, rechtopstaande plant.',
      height: '50-120 cm.',
      leaves: 'Lange, lancetvormige bladeren met duidelijk golvende randen.',
      flower: 'Dichte, vertakte trossen van groen-rode bloemen.',
      habitat: 'Berm, weiland, akker, oever en verstoorde grond.',
      flowering: 'Mei-september.',
      distribution: 'Zeer algemeen in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Andere zuringsoorten; golvende bladschouders en dichte vruchttrossen zijn kenmerkend.',
      ecosystemRole: 'Grote zaadproducerende voedselplant voor vogels en insecten.',
      fact: 'De rijpe trossen bevatten opvallende bruine, driehoekige vruchten.',
      history: 'Krulzuring is al lang een herkenbaar akker- en weidekruid en werd als veevoer gezien.',
      story: 'Krulzuring is een vertrouwde pionier op voedingsrijke, verstoorde grond.',
      edibility: 'Jonge bladeren kunnen in kleine hoeveelheden worden gebruikt, maar bevatten oxaalzuur. Niet eten bij nierproblemen of grote dagelijkse hoeveelheden.',
      medicinalUse: 'Traditioneel extern gebruikt, maar daarvoor is onvoldoende bewezen veiligheid; geen zelfmedicatie.'
    }, [
      'Golvende bladrand.',
      'Dichte roodbruine bloemtrossen.',
      'Hoge, stevige rechtopstaande groei.'
    ], ['curled dock']),

    createPlant('grote-klaproos', 'Grote klaproos', 'Papaver rhoeas', {
      family: 'Klaproosfamilie (Papaveraceae)',
      growthForm: 'Zachte, eenjarige kruidenplant.',
      height: '30-90 cm.',
      leaves: 'Geveerd ingesneden, meestal fijn behaarde bladeren.',
      flower: 'Enkele felrode, dunne bloembladen met zwarte vlek aan de voet.',
      habitat: 'Akkerland, bermen, braakliggende grond en tuinen.',
      flowering: 'Juni-september.',
      distribution: 'Verspreid tot plaatselijk algemeen op open bodems.',
      rarity: 'Vrij algemeen, in verband met akkerbeheer afgenomen.',
      lookalikes: 'Korensla heeft gele bloemen; bastaardklaproos heeft grijsgroene beharing.',
      ecosystemRole: 'Geef bestuivers nectar en stuifmeel; zaden voeden vogels.',
      fact: 'De bloem heeft de neiging de kleur te verliezen als ze verliest.',
      history: 'Grote klaproos verspreidde zich eeuwenlang met graan en werd een vertrouwde akkerbloem.',
      story: 'Na het meren van akkers of graven kan klaproos massaal opkomen uit langdurig slapende zaden.',
      edibility: 'Klaproos is niet gebruikelijk als gewone groente; bepaalde delen kunnen bij verkeerde dosering onveilig zijn. Alleen herkennen, niet thuis gebruiken.',
      medicinalUse: 'Klaproos bevat alkaloïden en kan bij verkeerde dosering bedwelmend zijn; niet gebruiken als geneesmiddel.'
    }, [
      'Felrode bloemblaadjes met zwarte vlek.',
      'Fijn ingesneden bladeren.',
      'Zachte, behaarde stengel.'
    ], ['corn poppy']),

    createPlant('hemelsleutel', 'Hemelsleutel', 'Hylotelephium telephium', {
      family: 'Vetplantenfamilie (Crassulaceae)',
      growthForm: 'Stevige, overblijvende vetplant met rechtopstaande stengels.',
      height: 'Meestal 30-60 cm.',
      leaves: 'Dikke, vlezig aanvoelende, eironde bladeren met een gezaagde rand.',
      flower: 'Roze tot purperrode stervormige bloemen in dichte, vlakke tuilen.',
      habitat: 'Droge graslanden, dijken, rotsige plekken en tuinen.',
      flowering: 'Juli-september.',
      distribution: 'Plaatselijk in Nederland; ook aangeplant en verwilderd.',
      rarity: 'Plaatselijk, vooral op droge en zonnige standplaatsen.',
      lookalikes: 'Andere vetplanten; de stevige stengel en brede, tegenoverstaande bladeren helpen bij herkenning.',
      ecosystemRole: 'Late nectarbron voor bijen, zweefvliegen en vlinders.',
      fact: 'De dikke bladeren slaan water op en helpen de plant droge perioden te doorstaan.',
      history: 'De soort werd vroeger vaak Sedum telephium genoemd en wordt al lang als sierplant gekweekt.',
      story: 'Hemelsleutel bloeit laat in de zomer wanneer veel andere graslandplanten al zijn uitgebloeid.',
      edibility: 'Niet als voedsel aanbevolen; gebruik geen wilde plant zonder zekere determinatie.',
      medicinalUse: 'Historisch uitwendig gebruikt, maar niet op wonden toepassen zonder deskundig advies.'
    }, [
      'Dikke, vlezig aanvoelende bladeren met een gezaagde rand.',
      'Rechtopstaande stengels met dichte tuilen roze tot purperrode bloemen.',
      'Bloeit laat in de zomer.'
    ], ['orpine', 'Sedum telephium']),

    createPlant('rode-klaver', 'Rode klaver', 'Trifolium pratense', {
      family: 'Vlinderbloemenfamilie (Fabaceae)',
      growthForm: 'Overblijvend kruid met rechtopstaande of liggende stengels.',
      height: '15-45 cm.',
      leaves: 'Drietalige, vaak licht gevlekte bladeren.',
      flower: 'Rond of eivormig roodroze bloemhoofdje.',
      habitat: 'Grasland, weiland, berm en wegbermen.',
      flowering: 'Mei-september.',
      distribution: 'Algemeen in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Aardbeiklaver heeft blekere, puntige bloemblaadjes.',
      ecosystemRole: 'Vastleggen van stikstof en belangrijk nectar voor bijen.',
      fact: 'De bladeren bevatten vaak een V-vormige lichte tekening.',
      history: 'Rode klaver werd lange tijd geteeld als voedzaam veevoer en groenbemester.',
      story: 'Rode klaver is traditioneel zowel veevoer als sierplant in grasland.',
      edibility: 'Bloemen en jonge bladeren kunnen als wild eten worden gebruikt, maar zijn niet geschikt bij onvoldoende determinatie.',
      medicinalUse: 'Extracten worden onderzocht voor overgangsklachten, maar kunnen hormoonachtige effecten hebben; niet zelf gebruiken.'
    }, [
      'Rode roze bolvormige bloemhoofdjes.',
      'Drietallig blad.',
      'Vuistdikke bladeren met vaak een lichte V-vlek.'
    ], ['red clover']),

    createPlant('blauwe-bosbes', 'Blauwe bosbes', 'Vaccinium myrtillus', {
      family: 'Heidefamilie (Ericaceae)',
      growthForm: 'Kleine, overblijvende struik met groene, kantige takken.',
      height: '20-60 cm.',
      leaves: 'Eirond, fijn gezaagd en heldergroen.',
      flower: 'Eivormig roze-witte belbloemen.',
      habitat: 'Zuur, humusrijk bos, vooral onder loof- en naaldbomen.',
      flowering: 'April-juni.',
      distribution: 'Plaatselijk in het duin- en zandgebied.',
      rarity: 'Vrij algemeen op geschikte zure bosbodems.',
      lookalikes: 'Rode bosbes heeft ronde takken en rode bes; vossenbes heeft een korrelige binnenkant.',
      ecosystemRole: 'Voedsel voor vogels en zoogdieren; vaste ondergroei.',
      fact: 'Het vruchtvlees is donkerblauw tot paars, niet wit.',
      history: 'Blauwe bosbes wordt al generaties lang in bosgebieden verzameld als seizoensfruit.',
      story: 'Bosbessen trekken zomer na zomer vogels en mensen naar eenzelfde bosperceel.',
      edibility: 'Rijpe vruchten zijn eetbaar en smaken vaak zoetzuur. Oude bessen moeten niet met giftige bladrozetplanten worden verward.',
      medicinalUse: 'Bosbes wordt in voedingssupplementen gebruikt, maar bewijs voor aandoeningen is beperkt; overleg bij diabetesmedicatie.'
    }, [
      'Kantige groene takken.',
      'Kleine eironde, heldergroene bladeren.',
      'Zwarte blauwe bessen met donker vruchtvlees.'
    ], ['bilberry', 'European blueberry']),

    createPlant('rood-guichelheil', 'Rood guichelheil', 'Anagallis arvensis', {
      family: 'Sleutelbloemfamilie (Primulaceae)',
      growthForm: 'Kleine, liggende tot opgerichte eenjarige plant.',
      height: '5-30 cm.',
      leaves: 'Eirond, tegenoverstaand of in kransen langs de stengel.',
      flower: 'Kleine rode of oranje bloemen met soms donkere vlekken.',
      habitat: 'Akkerland, zandige cultuurbodem en tuinen.',
      flowering: 'Mei-september.',
      distribution: 'Lokaal en afnemend in Nederland.',
      rarity: 'Vrij zeldzaam.',
      lookalikes: 'Klein glaskruid en andere kleine roodbloeiende kruiden; bloemen en tegenoverstaande bladen onderscheiden.',
      ecosystemRole: 'Kan bodembedekking op akkers geven en wordt door kleine insecten bezocht.',
      fact: 'De bloemen sluiten zich vaak bij bewolking of tegen de avond.',
      history: 'Rood guichelheil kreeg zijn naam uit oude volksopvattingen over geneeskracht, maar is giftig.',
      story: 'De soort wordt door intensieve landbouw steeds zeldzamer.',
      edibility: 'Niet als voedsel gebruiken; rood guichelheil geldt als giftig.',
      medicinalUse: 'Traditioneel medicijngebruik is onveilig en niet wetenschappelijk aangetoond.'
    }, [
      'Lage liggende groei.',
      'Tegenoverstaande eironde bladeren.',
      'Kleine vijfbladige oranje of rode bloemen.'
    ], ['scarlet pimpernel']),

    createPlant('paarse-dovenetel', 'Paars dovenetel', 'Lamium purpureum', {
      family: 'Lipbloemenfamilie (Lamiaceae)',
      growthForm: 'Eenjarige, zachte plant met vierkante stengels.',
      height: '10-30 cm.',
      leaves: 'Hartvormig, gekarteld en naar boven toe vaak paars.',
      flower: 'Lichtpaarsroze lipbloemen in compacte kransen.',
      habitat: 'Akker, tuin, tuinrand en verstoorde grond.',
      flowering: 'Januari-november, vaak het hele jaar.',
      distribution: 'Zeer algemeen.',
      rarity: 'Algemeen.',
      lookalikes: 'Gevlekte dovenetel heeft grotere witte-geflekte bladeren.',
      ecosystemRole: 'Vroege nectarbron voor bijen.',
      fact: 'Paars dovenetel bloeit in milde winterperioden.',
      history: 'Paars dovenetel is van oudsher een algemeen akkeronkruid en vroege bijenplant.',
      story: 'De plant verschijnt al vroeg op open bodem na de winter.',
      edibility: 'Jonge bladeren en bloemtops kunnen worden gegeten na zekere determinatie. Niet verzamelen in besmette gebieden.',
      medicinalUse: 'Traditioneel als mild kruid gebruikt, maar geen bewezen behandeling; bij allergie of medicijngebruik niet zelf gebruiken.'
    }, [
      'Vierkante stengel.',
      'Hartvormige, gekartelde bladeren.',
      'Paarsrode bloemen in topkransen.'
    ], ['purple dead-nettle']),

    createPlant('gewone-hennepnetel', 'Gewone hennepnetel', 'Galeopsis tetrahit', {
      family: 'Lipbloemenfamilie (Lamiaceae)',
      growthForm: 'Eenjarige, rechtopstaande plant met borstelige stengels.',
      height: '20-80 cm.',
      leaves: 'Getand, langwerpig-eirond tot grof getand.',
      flower: 'Twee-lippige witte of roze bloemen met gevlekt onderlipje.',
      habitat: 'Akker, bosrand, open loofbos, ruigte.',
      flowering: 'Juli-september.',
      distribution: 'Lokaal algemeen.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Brede hennepnetel heeft breder, minder ingesneden blaadjes.',
      ecosystemRole: 'Nectarbron voor bijen en hommels.',
      fact: 'De stengels zijn op de knopen soms sterk gezwollen.',
      history: 'Gewone hennepnetel groeide traditioneel op akkers en werd als onkruid uit graan verwijderd.',
      story: 'Hennepnetels danken hun naam aan hun hennepachtige bladeren.',
      edibility: 'Gebruik als voedsel is niet gebruikelijk en determinatie is lastig; niet voor foraging aanbevelen.',
      medicinalUse: 'Geen goed bewezen of veilige medicinale toepassing bekend.'
    }, [
      'Twee-lippige roze/witte bloemen.',
      'Grofe bladtekening.',
      'Stengel met borstelige haren.'
    ], ['common hemp-nettle']),

    createPlant('speerdistel', 'Speerdistel', 'Cirsium vulgare', {
      family: 'Composietenfamilie (Asteraceae)',
      growthForm: 'Tweejarige distel met krachtige rechtopgaande stengel.',
      height: '30-150 cm.',
      leaves: 'Groen, stekelig gelobd en aan onderzijde viltig.',
      flower: 'Roze-paarse schijfvormige bloemkoppen met stekende omwindselbladen.',
      habitat: 'Weiland, akker, berm en kapvlakte.',
      flowering: 'Juli-september.',
      distribution: 'Algemeen in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Andere Cirsium-soorten; enkele grote, vaak eenzame bloeiwijze onderscheidt.',
      ecosystemRole: 'Nectar en stuifmeel voor bijen en vlinders; zaden voor vogels.',
      fact: 'De stengels zijn vaak gevleugeld door doorlopende bladonderdelen.',
      history: 'Speerdistel is lang bekend als ruigteplant; distelvinken benutten de zaden.',
      story: 'De stekels beschermen de plant tegen vraat, maar insecten vinden de bloemen toegankelijk.',
      edibility: 'Jonge stengels en wortels kunnen na voorbereiding worden gegeten, maar veilig oogsten vereist beschermende handschoenen en juiste determinatie.',
      medicinalUse: 'Geen goed aangetoonde medicinale werking in moderne klinische toepassing.'
    }, [
      'Sterke stekels aan blad en bloem.',
      'Grote paarse bloemkoppen.',
      'Vleugelachtige bladvoortzettingen langs de stengel.'
    ], ['spear thistle']),

    createPlant('kale-jonker', 'Kale jonker', 'Cirsium palustre', {
      family: 'Composietenfamilie (Asteraceae)',
      growthForm: 'Tweejarige, hoge distel met behaarste stengel.',
      height: '60-150 cm.',
      leaves: 'Stekelig gelobd en langs de stengel neerlopend.',
      flower: 'Donkerroze, kleine bloemknoppen in cluster.',
      habitat: 'Vochtig grasland, heide en moerige weilanden.',
      flowering: 'Juli-september.',
      distribution: 'Plaatselijk algemeen op natte, zure grond.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Speerdistel heeft bredere, minder dichte bloemhoofdjes.',
      ecosystemRole: 'Late nectarbron voor insecten en nestmateriaal voor vogels.',
      fact: 'De naam verwijst naar het kale, weinig vertakte uiterlijk in natte groeiplaatsen.',
      history: 'Kale jonker is een oude Nederlandse volksnaam voor deze hoge moerasdistel.',
      story: 'Kale jonker geeft natte graslanden een paarse bloei rond hoogzomer.',
      edibility: 'Niet als voedsel aanbevolen door stekelige structuur en verwarring met giftige distelachtige soorten.',
      medicinalUse: 'Geen goed onderbouwde medicinale toepassing; niet zelf gebruiken.'
    }, [
      'Kleine donkeroze bloemknoppen in clusters.',
      'Lang neervloeiende stekelige bladeren.',
      'Hoge stengel op natte bodem.'
    ], ['marsh thistle']),

    createPlant('akkerdistel', 'Akkerdistel', 'Cirsium arvense', {
      family: 'Composietenfamilie (Asteraceae)',
      growthForm: 'Overblijvende distel met kruipende worteluitlopers.',
      height: '30-120 cm.',
      leaves: 'Langwerpig, golvend en stekelig gelobd.',
      flower: 'Kleine rozerode, geurige bloemhoofdjes in trosjes.',
      habitat: 'Akkerland, weiland, berm en verstoorde grond.',
      flowering: 'Juli-september.',
      distribution: 'Zeer algemeen.',
      rarity: 'Algemeen.',
      lookalikes: 'Speerdistel heeft hogere, enkele grotere bloemkoppen.',
      ecosystemRole: 'Belangrijke nectarplant voor bijen en vlinders.',
      fact: 'Akkerdistel vormt grote kolonies via ondergrondse uitlopers.',
      history: 'Akkerdistel geldt al eeuwen als hardnekkig landbouwonkruid, ondanks haar waarde voor bestuivers.',
      story: 'De soort wordt in landbouw vaak als lastig onkruid gezien, maar geeft veel bestuivers nectar.',
      edibility: 'Jonge bladeren kunnen worden verwerkt na stekels te verwijderen, maar om verwarring te voorkomen niet aanraadt bij onzekerheid.',
      medicinalUse: 'Traditioneel gebruikt voor bloedingen, maar modern bewijs ontbreekt; niet als behandeling gebruiken.'
    }, [
      'Stekelige langwerpige bladeren.',
      'Kleine roze bloemhoofdjes.',
      'Worteluitlopers vormen kolonies.'
    ], ['creeping thistle']),

    createPlant('hazenpootje', 'Hazenpootje', 'Trifolium arvense', {
      family: 'Vlinderbloemenfamilie (Fabaceae)',
      growthForm: 'Eenjarige, vaak liggende tot rechtopgaande plant.',
      height: '10-40 cm.',
      leaves: 'Smalle, drie deelblaadjes met behaarde toppen.',
      flower: 'Langwerpig, grijsgroenroze, vederachtig bloemhoofdje.',
      habitat: 'Droog, zandig, schrale en open grond.',
      flowering: 'Mei-september.',
      distribution: 'Plaatselijk algemeen in zandgebieden.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Andere klavers; vederig grijsgroen bloemhoofdje is kenmerkend.',
      ecosystemRole: 'Bodemstabilisatie en voeding voor bestuivers op schrale gronden.',
      fact: 'De lange haartjes maken het bloemhoofdje zacht en wollig.',
      history: 'Hazenpootje is een bekende plant van schrale zandwegen en open heidevelden.',
      story: 'De vorm van het bloemhoofdje doet denken aan een kleine hazenpoot.',
      edibility: 'Niet als voor-etende plant aanbevolen; voedingseigenschappen zijn beperkt en determinatie kan lastig zijn.',
      medicinalUse: 'Geen goed onderbouwde medicinale toepassing bekend.'
    }, [
      'Wollig, langwerpig bloemhoofdje.',
      'Smalle drie deelblaadjes.',
      'Groeit op droge zandbodem.'
    ], ['hare-foot clover']),

    createPlant('perzikkruid', 'Perzikkruid', 'Persicaria maculosa', {
      family: 'Duizendknoopfamilie (Polygonaceae)',
      growthForm: 'Eenjarige, rechtopstaande of liggende kruidachtige plant.',
      height: '20-80 cm.',
      leaves: 'Lancetvormig met donkere middenvlek en vliezige stippels.',
      flower: 'Dichte roze of witachtige aren.',
      habitat: 'Akkerland, moestuin, berm en natte ruigten.',
      flowering: 'Juni-november.',
      distribution: 'Zeer algemeen op verstoorde grond.',
      rarity: 'Algemeen.',
      lookalikes: 'Waterpeper heeft meer doorlopend loof zonder duidelijke middelvlek.',
      ecosystemRole: 'Zaadbron voor vogels en voedsel voor insecten.',
      fact: 'De donkerbruine vlek op het blad verschilt sterk in grootte.',
      history: 'Perzikkruid werd met akkerbouw en tuinieren verspreid en is al lang een algemeen akkeronkruid.',
      story: 'De soort wordt vaak als akkeronkruid gezien maar bloeit lang.',
      edibility: 'Niet als wild voedsel gebruiken; verwarring met waterpeper en andere duizendknoppen is mogelijk.',
      medicinalUse: 'Geen goed aangetoonde medicinale toepassing; niet gebruiken als zelfmedicatie.'
    }, [
      'Lancetvormige bladeren met donkere vlek.',
      'Roze aren.',
      'Korte oortjes aan de bladbasis.'
    ], ['redshank']),

    createPlant('waterpeper', 'Waterpeper', 'Persicaria hydropiper', {
      family: 'Duizendknoopfamilie (Polygonaceae)',
      growthForm: 'Eenjarige, opgerichte, sappige plant.',
      height: '20-80 cm.',
      leaves: 'Lancetvormig, vaak zonder vlek; met scherpe, peperige smaak.',
      flower: 'Losse, hangende witgroene of lichtroze aren.',
      habitat: 'Nat, open modderige grond langs sloten, vennen en weilanden.',
      flowering: 'Juli-november.',
      distribution: 'Plaatselijk algemeen in vochtige gebieden.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Perzikkruid heeft meestal donkere bladvlek en dichte bloemaren.',
      ecosystemRole: 'Gedijt op natte pionierplekken en levert zaden aan vogels.',
      fact: 'Bij knellen zijn blad en stengel scherp van smaak door een schilferig olie.',
      history: 'Waterpeper werd vroeger als scherpe smaakmaker gebruikt voordat peper algemeen beschikbaar was.',
      story: 'De scherpe smaak verklaart de Nederlandse en Engelse naam.',
      edibility: 'Historisch gebruikt als specerij, maar huidirritatie en verkeerde dosering mogelijk; niet aan onervaren verzamelaars aanbevelen.',
      medicinalUse: 'Traditionele toepassingen zijn onvoldoende veilig aangetoond; niet zelf gebruiken.'
    }, [
      'Scherpe, peperige smaak.',
      'Slanke hangende bloemaren.',
      'Groeit op natte modderige bodem.'
    ], ['water pepper']),

    createPlant('echte-koekoeksbloem', 'Echte koekoeksbloem', 'Silene flos-cuculi', {
      family: 'Anjerfamilie (Caryophyllaceae)',
      growthForm: 'Overblijvend kruid met rechtopgaande, vaak ruwe stengels.',
      height: '30-80 cm.',
      leaves: 'Tegenoverstaand, lancetvormig en aan de stengel toe smal.',
      flower: 'Roze bloem met vier diep ingesneden, franjeachtige slippen.',
      habitat: 'Vochtig grasland, veenweiden, slootkanten en natte weilanden.',
      flowering: 'Mei-juli.',
      distribution: 'Plaatselijk tot algemeen in natte streken.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Dagkoekoeksbloem heeft bredere niet-ingesneden bloembladen en groeit droger.',
      ecosystemRole: 'Nectar voor vlinders, nachtvlinders en bijen.',
      fact: 'De bloembladen zijn in vele smalle slippen verdeeld.',
      history: 'Echte koekoeksbloem was vroeger een kenmerkende bloeier van vochtige hooilanden.',
      story: 'De soort bloeit vaak tegelijk met graslandverzorging in mei en juni.',
      edibility: 'Jonge bladeren zijn in kleine hoeveelheden historisch gegeten, maar op vochtige plek kunnen ze verontreinigd zijn; niet als wilde groente aanbevelen.',
      medicinalUse: 'Geen goed aangetoonde medicinale toepassing bekend.'
    }, [
      'Vier franjeachtig ingesneden bloembladen.',
      'Lichte roze kleur.',
      'Groeit op vochtige graslanden.'
    ], ['ragged robin']),

    createPlant('dagkoekoeksbloem', 'Dagkoekoeksbloem', 'Silene dioica', {
      family: 'Anjerfamilie (Caryophyllaceae)',
      growthForm: 'Overblijvend, rechtopstaand, zacht behaard kruid.',
      height: '30-90 cm.',
      leaves: 'Tegenoverstaand, eirond en zachtharig.',
      flower: 'Roze tot lichtrode bloemen met vijf gespleten bloembladen.',
      habitat: 'Bosrand, oever, vochtige ruigte en wegberm.',
      flowering: 'April-juni.',
      distribution: 'Plaatselijk in het westen, midden en noordoosten.',
      rarity: 'Vrij algemeen in geschikte streken.',
      lookalikes: 'Avondkoekoeksbloem bloeit vooral in de avonduren wit en ruikt sterk.',
      ecosystemRole: 'Vroege nectarbron en leefgebied voor rupsen en bestuivers.',
      fact: 'Deze soort is tweehuisig: mannelijke en vrouwelijke bloemen zitten op verschillende planten.',
      history: 'Dagkoekoeksbloem is van oudsher een vertrouwde soort van bosranden en vochtige bermen.',
      story: 'De roze bloemen verschijnen vroeg in vochtige bossen en langs water.',
      edibility: 'Niet als gewone voeding gebruiken; sommige verwante anjerachtige planten kunnen irriteren.',
      medicinalUse: 'Geen bewezen veilige medicinale toepassing.'
    }, [
      'Roze bloemen met gevorkte bloemblaadjes.',
      'Zacht behaarde bladeren.',
      'Groei in vochtige ruigte.'
    ], ['red campion']),

    createPlant('hondsroos', 'Hondsroos', 'Rosa canina', {
      family: 'Rozenfamilie (Rosaceae)',
      growthForm: 'Hoge, vertakte struik met boogvormige takken.',
      height: '1-3 m.',
      leaves: 'Geveerd met meestal vijf tot zeven deelblaadjes.',
      flower: 'Lichtroze tot witte vijfbladige bloemen met gele meeldraden.',
      habitat: 'Struwelen, houtwallen, bosranden en duinhellingen.',
      flowering: 'Mei-juli.',
      distribution: 'Algemeen in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Viltroos heeft sterk behaarde bladeren; bijel speelt doorgaans minder uitgeprinte bloemblaadjes.',
      ecosystemRole: 'Voedsel voor vogels en bestuivers; biedt nestdekking.',
      fact: 'Na bloei vormen zich oranje-rode rozenbottels.',
      history: 'Hondsroos werd gebruikt als haagstruik en haar bottels dienden als wintervoedsel.',
      story: 'Rozenbottels waren in oorlogsjaren een belangrijke bron van vruchten.',
      edibility: 'Rijpe rozenbottels kunnen na verwijderen van zaadharen worden gebruikt. Ze moeten niet worden verzameld in verontreinigde gebieden.',
      medicinalUse: 'Rozenbottelpreparaten kunnen vitamine C leveren, maar geen vervanging voor medische zorg; interacties of allergie mogelijk.'
    }, [
      'Sikkelvormige stekels.',
      'Eenvoudige lichtroze vijfbladige bloemen.',
      'Rode oranje rozenbottels.'
    ], ['dog rose']),

    createPlant('pinksterbloem', 'Pinksterbloem', 'Cardamine pratensis', {
      family: 'Kruisbloemenfamilie (Brassicaceae)',
      growthForm: 'Kleine, overblijvende rozetplant.',
      height: '15-50 cm.',
      leaves: 'Onderste bladeren veervormig; bovenste smal.',
      flower: 'Vier witte tot lichtlila kroonbladen met gele meeldraden.',
      habitat: 'Vochtige weilanden, bronzones, graslanden en slootkanten.',
      flowering: 'April-mei.',
      distribution: 'Algemeen in vochtige graslanden.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Waterviooltje heeft vaak langere bloemtrossen; lookalikes met vier witte bloemblaadjes.',
      ecosystemRole: 'Vroege nectarplant voor bijen en vlinders.',
      fact: 'Naar de bloeitijd rond Pinksteren is de naam gebaseerd.',
      history: 'Pinksterbloem is een traditionele voorjaarsbode van vochtige Nederlandse graslanden.',
      story: 'De kleurige weiden rond mei worden mede door deze soort gekenmerkt.',
      edibility: 'Jonge bladeren smaken soms scherp; alleen uit schone, niet-bespoten plekken verzamelen.',
      medicinalUse: 'Geen goed aangetoonde medicinale toepassing; niet zelf gebruiken.'
    }, [
      'Vier lichtlila of witte bloemblaadjes.',
      'Geveerde grondbladeren.',
      'Groeit op natte weilanden.'
    ], ['cuckooflower']),

    createPlant('bermooievaarsbek', 'Bermooievaarsbek', 'Geranium pyrenaicum', {
      family: 'Ooievaarsbekfamilie (Geraniaceae)',
      growthForm: 'Overblijvende, rechtopstaande tot opstijgende plant.',
      height: 'Meestal 20-60 cm.',
      leaves: 'Ronde bladeren zijn handvormig in vijf tot zeven lobben verdeeld.',
      flower: 'Paarsroze bloemen met vijf ingesneden kroonbladen.',
      habitat: 'Bermen, heggen, graslanden en voedselrijke, verstoorde grond.',
      flowering: 'Mei-september.',
      distribution: 'Verspreid en plaatselijk verwilderd in Nederland.',
      rarity: 'Plaatselijk algemeen.',
      lookalikes: 'Andere ooievaarsbekken; de relatief grote paarsroze bloemen en diep gelobde bladeren helpen bij herkenning.',
      ecosystemRole: 'Kleine nectarbron en bodembedekking.',
      fact: 'Het rijpe vruchtje heeft een lange, snavelvormige stijl.',
      history: 'Bermooievaarsbek vestigde zich met de uitbreiding van akkers, wegen en bebouwing.',
      story: 'De soort groeit vaak langs wegen en heggen, waar ze ondanks haar opvallende bloemen over het hoofd kan worden gezien.',
      edibility: 'Niet als voedsel aanbevolen; determinatie van kleine Geranium-soorten is lastig.',
      medicinalUse: 'Geen goed aangetoonde medicinale toepassing voor deze soort.'
    }, [
      'Ronde bladeren zijn diep in vijf tot zeven lobben verdeeld.',
      'Paarsroze bloemen hebben vijf ingesneden kroonbladen.',
      'Rechtopstaande tot opstijgende plant van bermen en heggen.'
    ], ['hedgerow cranesbill', 'Pyrenean cranesbill']),

    createPlant('robertskruid', 'Robertskruid', 'Geranium robertianum', {
      family: 'Ooievaarsbekfamilie (Geraniaceae)',
      growthForm: 'Eenjarig tot overblijvend, soms rood aangelopen kruid.',
      height: '10-50 cm.',
      leaves: 'Geveerd ingesneden en sterk geurende na kneuzing.',
      flower: 'Roze tot paars, met vijf donkere nerven.',
      habitat: 'Schaduwrijke bosrand, muurvoet, berm en hagen.',
      flowering: 'April-november.',
      distribution: 'Algemeen in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Paarse reigersbek heeft schaarser ingesneden bladeren.',
      ecosystemRole: 'Voedsel voor insecten en bodembedekking.',
      fact: 'De plant kan bij kneuzing een scherpe geur verspreiden.',
      history: 'Robertskruid is al eeuwen bekend als geurige bewoner van muren, bosranden en erven.',
      story: 'Robertskruid wordt vaak aangetroffen op ruwe, beschaduwde plekken.',
      edibility: 'Niet als wilde groente aan te raden; de geur en bladeren doen denken aan verwante soorten.',
      medicinalUse: 'Traditioneel gebruikt maar modern bewijs ontbreekt; niet zelf gebruiken.'
    }, [
      'Sterk geurende ingesneden bladeren.',
      'Roze bloemen met donkere nerven.',
      'Rode stengel en bladnerven.'
    ], ['herb-Robert']),

    createPlant('reigersbek', 'Reigersbek', 'Erodium cicutarium', {
      family: 'Ooievaarsbekfamilie (Geraniaceae)',
      growthForm: 'Lage eenjarige tot tweejarige plant.',
      height: '10-50 cm.',
      leaves: 'Geveerd, fijn ingesneden en behaard.',
      flower: 'Vijflicht roze bloemen in langgesteelde schermpjes.',
      habitat: 'Zandige akkers, duinen, bermen en open plekken.',
      flowering: 'Maart-oktober.',
      distribution: 'Algemeen op droge, open zandbodem.',
      rarity: 'Algemeen.',
      lookalikes: 'Ooievaarsbekken hebben bredere, minder geveerde bladeren.',
      ecosystemRole: 'Vroege nectarbron en bodembedekking op open zand.',
      fact: 'Het vruchtje draait zich bij droogte als een schroef in de grond.',
      history: 'Reigersbek werd vroeger ook als veevoerplant op droge zandgrond aangetroffen.',
      story: 'De lange snavelachtige vrucht is kenmerkend voor reigersbekken.',
      edibility: 'Jonge bladeren kunnen in kleine hoeveelheden worden gebruikt, maar niet op verontreinigde zandbodems.',
      medicinalUse: 'Geen goed aangetoonde medicinale toepassing; niet als geneesmiddel gebruiken.'
    }, [
      'Fijn geveerde bladeren.',
      'Paarsroze bloemen in schermen.',
      'Lange spiraalvormige vruchten.'
    ], ['common stork\'s-bill']),

    createPlant('waterviolier', 'Waterviolier', 'Hottonia palustris', {
      family: 'Sleutelbloemfamilie (Primulaceae)',
      growthForm: 'Onderwaterlevende of drijvende overblijvende plant.',
      height: 'Boven water bloeistengel 20-50 cm.',
      leaves: 'Geveerd ingesneden bladeren onder water.',
      flower: 'Lichte roze tot witte sterbloemen in een kwast boven water.',
      habitat: 'Ondiepe, heldere, voedselarme sloot- en plassen.',
      flowering: 'April-juni.',
      distribution: 'Lokaal in stilstaande, kalkrijke en frisse wateren.',
      rarity: 'Vrij zeldzaam.',
      lookalikes: 'Gewoon sterrenkruid heeft minder fijn ingesneden onderwaterbladeren.',
      ecosystemRole: 'Zuurstofproducerende waterplant en neststek voor vissen en insecten.',
      fact: 'Alleen de top van de bloemstengel steekt meestal boven water uit.',
      history: 'Waterviolier hoorde vroeger bij heldere sloten en plassen en is een indicator van geschikte waterkwaliteit.',
      story: 'Heldere ondiepe plassen zijn belangrijk voor waterviolier.',
      edibility: 'Niet als voedsel gebruiken; in het wild zelden veilig en misschien verontreinigd.',
      medicinalUse: 'Geen aangetoonde veilige medicinale toepassing.'
    }, [
      'Fijn geveerde onderwaterbladeren.',
      'Stervormige roze of witte bloemen boven water.',
      'Groeit in helder stilstaand water.'
    ], ['water violet']),

    createPlant('reuzenbalsemien', 'Reuzenbalsemien', 'Impatiens glandulifera', {
      family: 'Balsaminenfamilie (Balsaminaceae)',
      growthForm: 'Eenjarige, holle, snelgroeiende plant.',
      height: '1-3 m.',
      leaves: 'Tegenoverstaand of kransstandig, langwerpig en scherp gezaagd.',
      flower: 'Grote roze tot witte lipbloemen met opvallende spoor.',
      habitat: 'Vochtige bosrand, oever, berm en ruigte.',
      flowering: 'Juli-september.',
      distribution: 'Vast algemeen langs water in Nederland.',
      rarity: 'Algemeen; invasieve uitheemse soort.',
      lookalikes: 'Touch-me-not heeft geel en geen sterk gekleurde zakbloem.',
      ecosystemRole: 'Biedt veel nectar, maar verdringt vaak lokale oeverflora.',
      fact: 'De rijpe zaaddozen springen bij aanraking open.',
      history: 'Reuzenbalsemien werd in de negentiende eeuw als sierplant uit de Himalaya ingevoerd.',
      story: 'De soort is uit Azië geïntroduceerd en verspreidt zich via snel barstende vruchten.',
      edibility: 'Delen zijn traditioneel niet als groente nuttig; zaad en nectar worden in sommige landen gebruikt, maar de soort kan pijnlijke huidreacties of darmklachten geven.',
      medicinalUse: 'Geen goed bewezen medicinale toepassing; externe recepten kunnen irritatie geven.'
    }, [
      'Zeer hoge holle stengel.',
      'Roze spoorbloemen.',
      'Zaaddozen springen bij aanraking open.'
    ], ['Himalayan balsam']),

    createPlant('muskuskaasjeskruid', 'Muskuskaasjeskruid', 'Malva moschata', {
      family: 'Kaaskruidfamilie (Malvaceae)',
      growthForm: 'Overblijvend, rechtopstaand, licht behaard kruid.',
      height: '30-80 cm.',
      leaves: 'Diep handvormig ingesneden tot veervormig.',
      flower: 'Grotere, bleekroze bloemen met donkerdere nerven.',
      habitat: 'Droge bermen, graslanden, zandwegbermen.',
      flowering: 'Juni-augustus.',
      distribution: 'Plaatselijk in zandgebieden.',
      rarity: 'Vrij zeldzaam.',
      lookalikes: 'Groot kaasjeskruid heeft minder diep ingesneden bladeren.',
      ecosystemRole: 'Nectarplant voor bijen en andere insecten.',
      fact: 'De bladeren kunnen in zonnig weer een muskgeur verspreiden.',
      history: 'Muskuskaasjeskruid wordt al lang als sierplant in cottage- en boerentuinen gekweekt.',
      story: 'De soort groeit langs droge bermen en staat soms verborgen in hoge ruigte.',
      edibility: 'Bloemen en jonge bladeren kunnen als eetbaar versieringen worden gebruikt na juiste determinatie.',
      medicinalUse: 'Traditioneel gebruikt als slijmplant; geen bewijs dat het aandoeningen behandelt.'
    }, [
      'Diep ingesneden handvormige bladeren.',
      'Paarse roze bloemblaadjes.',
      'Muskusgeur bij warme bladeren.'
    ], ['musk mallow']),

    createPlant('groot-kaasjeskruid', 'Groot kaasjeskruid', 'Malva sylvestris', {
      family: 'Kaaskruidfamilie (Malvaceae)',
      growthForm: 'Tweejarige tot overblijvende, opstijgende plant.',
      height: '30-100 cm.',
      leaves: 'Rond, zwak gelobd en licht gekarteld.',
      flower: 'Paarse bloemen met donkere nerven en diep ingesneden blaadjes.',
      habitat: 'Berm, wegkant, akker en tuinmuur.',
      flowering: 'Mei-september.',
      distribution: 'Plaatselijk algemeen in Zuid-Nederland en langs bebouwing.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Muskuskaasjeskruid heeft diep ingesneden bladeren.',
      ecosystemRole: 'Nectarbron voor bijen en vlinders.',
      fact: 'De ronde rijpe vruchten lijken op kleine kaasjes.',
      history: 'Groot kaasjeskruid werd vanouds in tuinen gekweekt en soms als verzachtend kruid gebruikt.',
      story: 'De naam kaasjeskruid komt van de schijfvormige vruchten.',
      edibility: 'Bladeren en bloemen zijn traditioneel eetbaar, maar komen uit verontreinigde plekken niet in aanmerking.',
      medicinalUse: 'Traditioneel gebruikt als slijm bij keelpijn; de werking is beperkt aangetoond en vervangt geen artsbezoek.'
    }, [
      'Ronde zwak gelobde bladeren.',
      'Paarsroze bloemen met donkere adering.',
      'Vruchten als kleine schijfjes.'
    ], ['common mallow']),

    createPlant('wilgenroosje', 'Wilgenroosje', 'Chamaenerion angustifolium', {
      family: 'Teunisbloemfamilie (Onagraceae)',
      growthForm: 'Hoge overblijvende plant met worteluitlopers.',
      height: '80-150 cm.',
      leaves: 'Lancetvormig, duidelijk geaderd en afwisselend.',
      flower: 'Opgaande roze bloemaren met vier gevleugelde bloembladen.',
      habitat: 'Kapvlakten, verstoorde bosbodems, bermen en puin.',
      flowering: 'Juni-september.',
      distribution: 'Algemeen op lichte, open en voedselrijke bodems.',
      rarity: 'Algemeen.',
      lookalikes: 'Harig wilgenroosje heeft vierlopige stengel en bredere bloemen.',
      ecosystemRole: 'Snel koloniserende pionierplant voor insecten op open grond.',
      fact: 'Na een bosbrand of kap kan het in grote trossen verschijnen.',
      history: 'Wilgenroosje werd traditioneel brandkruid genoemd omdat het na branden massaal opkomt.',
      story: 'De soort wordt ook brandkruid genoemd wegens zijn snelle komst na vuur.',
      edibility: 'Jonge scheuten worden soms gegeten; zekerheid en gezonde grond zijn belangrijk.',
      medicinalUse: 'Extracten worden onderzocht voor urineklachten, maar bewijs en dosering zijn niet voor zelfmedicatie geschikt.'
    }, [
      'Hoge aaneengesloten roze bloemaren.',
      'Lancetvormige afwisselende bladeren.',
      'Groeit via ondergrondse uitlopers.'
    ], ['rosebay willowherb']),

    createPlant('harig-wilgenroosje', 'Harig wilgenroosje', 'Epilobium hirsutum', {
      family: 'Teunisbloemfamilie (Onagraceae)',
      growthForm: 'Robuust overblijvend kruid met behaarde stengels.',
      height: '80-180 cm.',
      leaves: 'Grote tegenoverstaande, behaarde, scherp gezaagde bladeren.',
      flower: 'Roze vierbladige bloemen in losse eindstandige aren.',
      habitat: 'Oevers, natte rietlanden, sloten en moerassen.',
      flowering: 'Juni-september.',
      distribution: 'Algemeen langs voedselrijk, stilstaand water.',
      rarity: 'Algemeen.',
      lookalikes: 'Wilgenroosje heeft smalle bladeren en hoge rechte aren.',
      ecosystemRole: 'Nectarplant en dekking langs natte oevers.',
      fact: 'De lange stengel kan dicht beharing en kleverige haren dragen.',
      history: 'Harig wilgenroosje is al lang een kenmerkende hoge plant van sloten en moerasoevers.',
      story: 'De soort vormt dikwijls hoge, roze oevers begroeid met riet.',
      edibility: 'Niet als gewone groente aan te raden; verwarring met andere wilgenroosjes is mogelijk.',
      medicinalUse: 'Geen voldoende bewezen medicinale toepassing voor zelfgebruik.'
    }, [
      'Sterke beharing op stengel en bladeren.',
      'Grote tegenoverstaande bladeren.',
      'Roze bloemen langs natte oevers.'
    ], ['great willowherb']),

    createPlant('bergbasterdwederik', 'Bergbasterdwederik', 'Epilobium montanum', {
      family: 'Teunisbloemfamilie (Onagraceae)',
      growthForm: 'Overblijvend, rechtopstaand kruid.',
      height: '30-80 cm.',
      leaves: 'Eirond, tegenoverstaand of afwisselend met getande rand.',
      flower: 'Kleine lichtroze, diep gespleten bloemen.',
      habitat: 'Bosrand, heg, muurvoet en vochtige schaduw.',
      flowering: 'Juni-september.',
      distribution: 'Algemeen in vochtige bossen en schaduwrijke plekken.',
      rarity: 'Algemeen.',
      lookalikes: 'Andere kleine wilgenroosjes; lage stengel en eironde blad voegen samen.',
      ecosystemRole: 'Nectar voor kleine insecten en bodembegroeiing.',
      fact: 'De vrucht is een lange doos die wollige zaden verspreidt.',
      history: 'Bergbasterdwederik is een oude inheemse bos- en schaduwplant van Europa.',
      story: 'Deze kleine soort voedt zich in de schaduw van bos en muren.',
      edibility: 'Niet als eetplant gebruiken; verwisselbare soortkenmerken.',
      medicinalUse: 'Geen bewezen medicinale toepassing; niet zelf gebruiken.'
    }, [
      'Kleine lichtroze vierbladige bloemen.',
      'Eironde tegenoverstaande bladeren.',
      'Langwerpige vruchtkapsels.'
    ], ['broad-leaved willowherb']),

    createPlant('akkerwinde', 'Akkerwinde', 'Convolvulus arvensis', {
      family: 'Windenfamilie (Convolvulaceae)',
      growthForm: 'Overblijvende klimplant of liggende plant met wortelstokken.',
      height: 'Kransen van 20-100 cm lang.',
      leaves: 'Pijlvormig, lang gesteeld en afwisselend.',
      flower: 'Trechtervormige witte of lichtroze bloemen met vijf zichtbare banen.',
      habitat: 'Akker, berm, tuin, zand en verstoorde grond.',
      flowering: 'Juni-september.',
      distribution: 'Zeer algemeen in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Haagwinde heeft groter hartvormig blad en vaak witte bloemen.',
      ecosystemRole: 'Nectarbron en nest- en dekplant voor insecten.',
      fact: 'De wortelstok kan diep door de grond lopen.',
      history: 'Akkerwinde werd door boeren al lang als hardnekkig onkruid bestreden.',
      story: 'Akkerwinde kan snel akkers en heggen bedekken.',
      edibility: 'Niet als voedsel aanbevolen; de plant kan darmklachten veroorzaken.',
      medicinalUse: 'Laxatieve werking is niet veilig aangetoond en kan darmproblemen versterken.'
    }, [
      'Pijlvormige bladeren.',
      'Witte lichtroze trechterbloem.',
      'Windende of liggende stengel.'
    ], ['field bindweed']),

    createPlant('watermunt', 'Watermunt', 'Mentha aquatica', {
      family: 'Lipbloemenfamilie (Lamiaceae)',
      growthForm: 'Overblijvend kruid met vierkante stengels en uitlopers.',
      height: '30-90 cm.',
      leaves: 'Eirond, gekarteld en sterk geurend na kneuzing.',
      flower: 'Roze paarse bolvormige bloemhoofdjes.',
      habitat: 'Oevers, natte weilanden, sloten en moerassen.',
      flowering: 'Juli-september.',
      distribution: 'Algemeen langs voedselrijk, nat grondgebied.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Akkermunt heeft kleinere bloemhoofdjes en groei op drogere bodem.',
      ecosystemRole: 'Nectarplant voor bijen en vlinders; bodembedekking langs water.',
      fact: 'De plant verspreidt een muntgeur door bladolie.',
      history: 'Watermunt werd traditioneel geplukt als geurend kruid langs sloten en beekjes.',
      story: 'Watermunt bloeit vaak als een paarse toplaag boven het oevergras.',
      edibility: 'Bladeren kunnen in kleine hoeveelheden als kruiden worden gebruikt uit schone bronnen. Verkeerd gebruik in voedsel kan irriteren.',
      medicinalUse: 'Traditioneel gebruikt voor spijsvertering; sterke muntolie kan reflux versterken en is niet voor kind of bij medicijnen veilig.'
    }, [
      'Sterke muntgeur.',
      'Vierkante stengel.',
      'Bolvormig paarsroze bloemhoofdje.'
    ], ['water mint']),

    createPlant('vingerhoedskruid', 'Vingerhoedskruid', 'Digitalis purpurea', {
      family: 'Weegbreefamilie (Plantaginaceae)',
      growthForm: 'Tweejarige, rechtopstaande, viltige rozetplant.',
      height: '60-150 cm.',
      leaves: 'Grote, langwerpige bladeren in de eerste rozet en hoger aan de stengel.',
      flower: 'Grote, hangende paarse klokvormige bloemen met donkere vlekken.',
      habitat: 'Zonnige bosrand, heide en kapvlakte.',
      flowering: 'Juni-september.',
      distribution: 'Plaatselijk algemeen, vooral in zandgebieden.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Wel bekende bloem, maar geen andere soort heeft exact het vingerhoedpatroon.',
      ecosystemRole: 'Nectar voor hommels en bestuivers.',
      fact: 'De bloemen worden door hommels van binnenuit bezocht.',
      history: 'Vingerhoedskruid werd in de achttiende eeuw bekend als bron van stoffen voor hartmedicatie.',
      story: 'De soort leverde stoffen die de basis vormden voor modern hartmedicijn.',
      edibility: 'Zeer giftig. Alle delen, ook nectar of bladeren, kunnen bij inslikken hartritmestoornissen, braken en overlijden veroorzaken.',
      medicinalUse: 'Digoxine uit verwante digitalissoorten is een streng gecontroleerd hartmedicijn; niet zelf maken of gebruiken.'
    }, [
      'Grote hangende klokbloemen.',
      'Donker gevlekte binnenkant.',
      'Grote rozette bladeren; gehele plant giftig.'
    ], ['foxglove']),

    createPlant('koninginnenkruid', 'Koninginnenkruid', 'Eupatorium cannabinum', {
      family: 'Composietenfamilie (Asteraceae)',
      growthForm: 'Hoge overblijvende plant met stevige stengels.',
      height: '60-150 cm.',
      leaves: 'Tegenoverstaand en diep handvormig tot 3-5 delen.',
      flower: 'Dichte vlakke tuilen van witte tot lichtrode buisbloemen.',
      habitat: 'Vochtige ruigte, rietland, bosrand en oevers.',
      flowering: 'Juli-september.',
      distribution: 'Algemeen langs natte oevers in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Andere handvormig ingesneden soorten; de oppositely leaves and pink bloemen onderscheiden.',
      ecosystemRole: 'Voedsel voor vlinders en late bloembestuivers.',
      fact: 'De soort wordt sterk bezocht door vlinders in natte ruigten.',
      history: 'Koninginnenkruid is een traditionele Nederlandse naam voor deze opvallende oeverplant.',
      story: 'De harde struikformatie maakt het een vaste hoge oeverplant.',
      edibility: 'Niet als voedingsplant gebruiken.',
      medicinalUse: 'Bevat mogelijk levertoxische pyrrolizidine-alkaloïden; niet inslikken of als zelfmedicatie gebruiken.'
    }, [
      'Geheel tegenoverstaande handvormige bladeren.',
      'Vlakke tuilen van witroze bloemen.',
      'Hoge stevige stengel.'
    ], ['hemp-agrimony']),

    createPlant('echte-valeriaan', 'Echte valeriaan', 'Valeriana officinalis', {
      family: 'Kardinaalsmutsfamilie (Caprifoliaceae)',
      growthForm: 'Hoge overblijvende kruidplant met holle stengel.',
      height: '60-150 cm.',
      leaves: 'Geveerd met meerdere lancetvormige deelblaadjes.',
      flower: 'Roze-witte bloemen in ruime schermachtige tuilen.',
      habitat: 'Vochtige bosrand, beekdal, oever en natte ruigte.',
      flowering: 'Mei-augustus.',
      distribution: 'Plaatselijk algemeen in natte streken.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Kleine valeriaan heeft minder deelblaadjes en kleinere bloemen.',
      ecosystemRole: 'Nectarbron voor insecten en dekking aan oevers.',
      fact: 'Wortels verspreiden bij verwarmen een kenmerkende muffe geur.',
      history: 'Valeriaanwortel is al eeuwenlang gebruikt in Europese kruidengeneeskunde en parfumerie.',
      story: 'Valeriaanwortel werd historisch als aromatische plant gebruikt.',
      edibility: 'Niet als wild voedsel gebruiken; wortels kunnen prikkelend werken en zijn moeilijk veilig te doseren.',
      medicinalUse: 'Extracten kunnen slaperigheid geven en wisselwerking met slaapmiddelen hebben; niet zonder arts/apotheker gebruiken.'
    }, [
      'Geveerde bladeren.',
      'Roze witte schermtuil.',
      'Sterke, muffige wortelgeur.'
    ], ['common valerian']),

    createPlant('groot-hoefblad', 'Groot hoefblad', 'Petasites hybridus', {
      family: 'Composietenfamilie (Asteraceae)',
      growthForm: 'Robuuste overblijvende plant met ondergrondse uitlopers.',
      height: 'Bloemen 15-40 cm; bladeren 30-100 cm.',
      leaves: 'Enorme hartvormige tot niervormige bladeren op lange stelen.',
      flower: 'Rozewitte bloemschermen, kort voor het blad verschijnen.',
      habitat: 'Vochtige oevers, beekdalen en natte weilanden.',
      flowering: 'Maart-april.',
      distribution: 'Plaatselijk algemeen langs beek en rivier.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Gewoon hoefblad heeft gele bloempjes en stippels in het blad.',
      ecosystemRole: 'Vroege nectarbron en bescherming voor oeverbodems.',
      fact: 'De grote bladeren kunnen heel snel na de bloei uitgroeien.',
      history: 'Groot hoefblad werd vroeger als breed blad gebruikt om hoofd en voedsel tegen regen te beschutten.',
      story: 'Grote hoefbladvelden geven begroeide beekoevers een opvallende grote bladstructuur.',
      edibility: 'Niet rauw eten; sommige traditionele bereiden zijn onveilig door pyrrolizidine-alkaloïden.',
      medicinalUse: 'Hoefbladextracten kunnen leverrisico en allergische reacties geven; niet zelf gebruiken.'
    }, [
      'Enorme ronde hartvormige bladeren.',
      'Roze bloemtrossen voor de bladeren.',
      'Groeit in natte oeverstreken.'
    ], ['butterbur']),

    createPlant('zwanenbloem', 'Zwanenbloem', 'Butomus umbellatus', {
      family: 'Zwanenbloemfamilie (Butomaceae)',
      growthForm: 'Overblijvende waterplant met wortelstok.',
      height: '50-120 cm boven het water.',
      leaves: 'Lang, lintvormig en driekantig.',
      flower: 'Roze zesbladige bloemen in een sierlijke bloemscherm.',
      habitat: 'Ondiep, stilstaand of langzaam stromend zoet water.',
      flowering: 'Juni-augustus.',
      distribution: 'Lokaal in laaglandplassen, sloten en rivieroevers.',
      rarity: 'Vrij zeldzaam.',
      lookalikes: 'Trosbies heeft knotsvormige bloemen en geen grote roze bloemsliert.',
      ecosystemRole: 'Voedsel en nectar voor insecten; beschutting in oeverwater.',
      fact: 'De driehoeksdoorsnede van de bladeren is een goed herkenningskenmerk.',
      history: 'Zwanenbloem is een inheemse waterplant die al lang in vijvers en botanische tuinen wordt gewaardeerd.',
      story: 'Zwanenbloem werd in vijvers en parken aangeplant als sierplant.',
      edibility: 'Niet als eten gebruiken; noemenswaardige giftigheid is niet goed aangetoond, maar determinatie en zoetwatervuil zijn risicovol.',
      medicinalUse: 'Geen goed aangetoonde medicinale toepassing.'
    }, [
      'Roze bloemscherm boven het water.',
      'Lange driekante lintbladeren.',
      'Groeit in ondiep zoet water.'
    ], ['flowering-rush'])
  ]
};
