const treeDetailsById = {
  'japanse-notenboom': {
    height: 'Meestal 20-35 m.',
    width: 'Kroon vaak 10-15 m breed.',
    bark: 'Grijsbruin; bij oudere bomen ontstaan diepe lengtescheuren en richels.',
    distribution: 'Oorspronkelijk uit China; in Nederland aangeplant als park- en straatboom.',
    lookalikes: 'De waaiervormige bladeren zijn opvallend anders dan die van loofbomen; jonge exemplaren kunnen met andere sierbomen worden verward.',
    edibility: 'De rijpe zaden worden in Oost-Azië gegeten, maar alleen na het zorgvuldig verwijderen van de stinkende buitenlaag en grondig koken of roosteren. Eet ze niet rauw en slechts met mate; de zaden kunnen giftig zijn. De schors is niet eetbaar.',
    history: 'Een zeer oude boomlijn die al miljoenen jaren bestaat. In Oost-Azië wordt de soort al eeuwen bij tempels geplant.',
    lifespan: 'Vaak honderden jaren; uitzonderlijke exemplaren zijn ouder dan 1.000 jaar.'
  },
  slangenden: {
    height: 'In het natuurlijke verspreidingsgebied meestal 20-30 m.',
    width: 'Kroon ongeveer 8-12 m breed.',
    bark: 'Grijsbruin en gegroefd; de schors wordt met de leeftijd dikker.',
    distribution: 'Van nature in de Andes van Chili en Argentinië; in Nederland aangeplant als opvallende parkboom.',
    lookalikes: 'Kan op andere araucaria-soorten lijken; de grote, stijve driehoekige bladeren zijn kenmerkend.',
    edibility: 'De grote zaden worden traditioneel door Mapuche-volken gegeten, doorgaans gekookt of geroosterd. Verzamel ze niet zonder zekere determinatie en toestemming; de schors is niet eetbaar.',
    history: 'De zaden zijn al lange tijd een voedselbron voor Mapuche-gemeenschappen in de Andes.',
    lifespan: 'Kan honderden jaren oud worden; sommige exemplaren leven meer dan 1.000 jaar.'
  },
  jeneverbes: {
    height: 'Meestal 1-10 m; soms hoger als kleine boom.',
    width: 'Ongeveer 1-5 m, afhankelijk van de groeivorm.',
    bark: 'Grijsbruin en vezelig; schilfert bij oudere stammen in smalle stroken af.',
    distribution: 'Van nature op het noordelijk halfrond, ook in Nederland; vooral op open, droge en voedselarme plekken.',
    lookalikes: 'Kan op andere jeneverbessen lijken; de naalden staan meestal met drie bij elkaar en hebben een lichte band.',
    edibility: 'De rijpe bessen (besachtige kegels) van gewone jeneverbes worden als specerij gebruikt, meestal gedroogd en in kleine hoeveelheden. Gebruik alleen zeker gedetermineerde vruchten; andere jeneverbes-soorten kunnen ongeschikt of schadelijk zijn. Schors niet eten.',
    history: 'Jeneverbesvruchten worden traditioneel gebruikt bij wildgerechten en voor het kruiden van dranken.',
    lifespan: 'Vaak 100-200 jaar; oude exemplaren kunnen langer leven.'
  },
  watercipres: {
    height: 'Meestal 25-35 m.',
    width: 'Kroon ongeveer 6-10 m breed.',
    bark: 'Roodbruin, vezelig en in lange stroken afschilferend.',
    distribution: 'Oorspronkelijk uit een klein gebied in centraal China; in Nederland aangeplant in parken en tuinen.',
    lookalikes: 'Lijkt op moerascipres, maar de naalden staan tegenover elkaar aan de twijg in plaats van verspreid.',
    edibility: 'Niet als voedsel gebruiken; er is geen gangbare veilige bereiding van de kegels of schors. Schors niet eten.',
    history: 'De soort werd in de twintigste eeuw herontdekt als levende soort nadat zij alleen als fossiel bekend was.',
    lifespan: 'Doorgaans enkele honderden jaren; betrouwbare maximumleeftijden zijn minder goed vastgesteld.'
  },
  mammoetboom: {
    height: 'In Nederland vaak 30-50 m; in Californië tot ruim 80 m.',
    width: 'De kroon kan 8-15 m breed worden.',
    bark: 'Zeer dik, roodbruin en vezelig; beschermt de stam tegen brand.',
    distribution: 'Van nature op de westelijke hellingen van de Sierra Nevada in Californië; in Nederland aangeplant.',
    lookalikes: 'Lijkt op kustmammoetboom; de kegels zijn klein en de naalden schubvormig.',
    edibility: 'Kegels en schors zijn geen voedsel; niet eten. De schors is niet eetbaar.',
    history: 'Bekend om zijn enorme stamomvang en als icoon van de reuzenbomenbossen in Californië.',
    lifespan: 'Kan meer dan 3.000 jaar oud worden.'
  },
  reuzenzilverspar: {
    height: 'Meestal 40-70 m in het natuurlijke verspreidingsgebied.',
    width: 'Kroon ongeveer 8-15 m breed.',
    bark: 'Jong glad en grijsbruin; bij oudere bomen donkerder en gegroefd.',
    distribution: 'Van nature in westelijk Noord-Amerika; in Nederland aangeplant in parken en bossen.',
    lookalikes: 'Lijkt op andere zilversparren; de geurige naalden en grote, rechtopstaande kegels helpen bij herkenning.',
    edibility: 'Niet voor consumptie aanbevolen; naalden, zaden en schors niet eten.',
    history: 'Wordt in Noord-Amerika gebruikt als houtboom en soms als kerstboom.',
    lifespan: 'Vaak enkele honderden jaren; uitzonderlijke bomen kunnen ouder worden.'
  },
  moerascipres: {
    height: 'Meestal 25-40 m.',
    width: 'Kroon ongeveer 8-15 m breed.',
    bark: 'Roodbruin tot grijsbruin, vezelig en diep gegroefd.',
    distribution: 'Van nature in het zuidoosten van de Verenigde Staten en delen van Mexico; in Nederland aangeplant, vaak bij water.',
    lookalikes: 'Lijkt op watercipres; moerascipresnaalden staan verspreid aan de twijg en de boom kan wortelknieën vormen.',
    edibility: 'Niet als voedsel gebruiken; kegels en schors niet eten.',
    history: 'De karakteristieke wortelknieën en moerasbossen zijn bekend uit de zuidelijke Verenigde Staten.',
    lifespan: 'Kan honderden jaren oud worden; oude exemplaren bereiken soms meer dan 1.000 jaar.'
  },
  'gewone-zilverspar': {
    height: 'Meestal 30-50 m.',
    width: 'Kroon ongeveer 8-12 m breed.',
    bark: 'Jong glad en grijs; later donkerder en geschubd of gegroefd.',
    distribution: 'Van nature in berggebieden van Midden- en Zuid-Europa; in Nederland vooral aangeplant.',
    lookalikes: 'Lijkt op Nordmannspar; de naalden hebben vaak een ingesneden top en de kegels staan rechtop.',
    edibility: 'Niet voor consumptie aanbevolen; naalden, zaden en schors niet eten.',
    history: 'Een belangrijke Europese houtboom die ook als kerstboom wordt gebruikt.',
    lifespan: 'Kan ongeveer 500 jaar oud worden.'
  },
  nordmannspar: {
    height: 'In het natuurlijke verspreidingsgebied meestal 30-60 m.',
    width: 'Kroon ongeveer 8-12 m breed.',
    bark: 'Grijsbruin; bij oudere bomen ontstaan schubben en ondiepe groeven.',
    distribution: 'Van nature in de Kaukasus en het noordoosten van Turkije; in Nederland veel aangeplant als kerstboom.',
    lookalikes: 'Lijkt op gewone zilverspar; de naalden zijn vaak afgerond en staan rondom de twijg.',
    edibility: 'Niet voor consumptie aanbevolen; naalden, zaden en schors niet eten.',
    history: 'Een van de meest gebruikte kerstbomen in Nederland en Europa.',
    lifespan: 'Kan enkele honderden jaren oud worden.'
  },
  atlasceder: {
    height: 'Meestal 30-40 m.',
    width: 'Kroon vaak 10-15 m breed.',
    bark: 'Grijsbruin en bij oudere bomen diep gegroefd.',
    distribution: 'Van nature in het Atlasgebergte in Noord-Afrika; in Nederland aangeplant als parkboom.',
    lookalikes: 'Lijkt op andere ceders; naalden in bundels en rechtopstaande tonvormige kegels zijn kenmerkend.',
    edibility: 'Niet voor consumptie aanbevolen; kegels, naalden en schors niet eten.',
    history: 'Al lang aangeplant als sierboom; blauwnaaldige vormen zijn populair in Europese tuinen.',
    lifespan: 'Kan honderden jaren oud worden.'
  },
  'japanse-lariks': {
    height: 'Meestal 20-40 m.',
    width: 'Kroon ongeveer 6-10 m breed.',
    bark: 'Roodbruin en diep gegroefd; bij oudere bomen dik en schilferig.',
    distribution: 'Van nature in Japan; in Nederland aangeplant voor bosbouw en als sierboom.',
    lookalikes: 'Lijkt op Europese lariks; de Japanse soort heeft vaak afstaande schubben aan de kegels.',
    edibility: 'Niet voor consumptie aanbevolen; zaden en schors niet eten.',
    history: 'Buiten Japan veel aangeplant voor houtproductie en bosbouw.',
    lifespan: 'Vaak 200-300 jaar.'
  },
  'europese-lariks': {
    height: 'Meestal 25-45 m.',
    width: 'Kroon ongeveer 6-12 m breed.',
    bark: 'Roodbruin, dik en diep gegroefd bij oudere bomen.',
    distribution: 'Van nature in de Europese Alpen en andere berggebieden; in Nederland aangeplant.',
    lookalikes: 'Lijkt op Japanse lariks; de kleine kegels blijven vaak langer aan de takken zitten.',
    edibility: 'Niet voor consumptie aanbevolen; zaden en schors niet eten.',
    history: 'Al eeuwen belangrijk als duurzaam constructiehout in delen van de Alpen.',
    lifespan: 'Kan 500 jaar of ouder worden.'
  },
  'servische-spar': {
    height: 'Meestal 20-35 m.',
    width: 'Smalle kroon, doorgaans 3-6 m breed.',
    bark: 'Dun, grijsbruin en licht gegroefd.',
    distribution: 'Van nature in een klein gebied op de Balkan; in Nederland aangeplant als sierboom.',
    lookalikes: 'Lijkt op andere sparren; de smalle kroon en zilverachtige onderzijde van de naalden vallen op.',
    edibility: 'Niet voor consumptie aanbevolen; kegels, naalden en schors niet eten.',
    history: 'Een zeldzame Balkanboom die buiten het natuurlijke gebied veel als sierboom is geplant.',
    lifespan: 'Vaak enkele honderden jaren.'
  },
  fijnspar: {
    height: 'Meestal 30-50 m.',
    width: 'Kroon ongeveer 8-12 m breed.',
    bark: 'Roodbruin en schilferig; bij oudere bomen grover en gegroefd.',
    distribution: 'Van nature in Noord-, Midden- en Oost-Europa; in Nederland veel aangeplant, maar niet van nature inheems.',
    lookalikes: 'Lijkt op andere sparren; de scherpe naalden staan rondom de twijg en de lange kegels hangen omlaag.',
    edibility: 'Niet voor consumptie aanbevolen; naalden, kegels en schors niet eten.',
    history: 'Veel gebruikt als houtboom en kerstboom; speelt een grote rol in Europese bosbouw.',
    lifespan: 'Kan 300-600 jaar oud worden.'
  },
  blauwspar: {
    height: 'Meestal 20-30 m.',
    width: 'Kroon ongeveer 6-10 m breed.',
    bark: 'Grijsbruin en gegroefd; jonge takken zijn vaak oranjebruin.',
    distribution: 'Van nature in de Rocky Mountains van Noord-Amerika; in Nederland aangeplant als sierboom.',
    lookalikes: 'Lijkt op andere sparren; de stijve, vaak blauwgrijze naalden zijn opvallend scherp.',
    edibility: 'Niet voor consumptie aanbevolen; naalden, kegels en schors niet eten.',
    history: 'Vooral bekend als sierboom; de blauwe kleur is geliefd in tuinen en parken.',
    lifespan: 'Vaak 200-400 jaar; soms ouder.'
  },
  sitkaspar: {
    height: 'Meestal 40-60 m; in het natuurlijke gebied soms hoger.',
    width: 'Kroon ongeveer 8-12 m breed.',
    bark: 'Dun, roodbruin en schilferig in kleine plaatjes.',
    distribution: 'Van nature langs de Pacifische kust van Noord-Amerika; in Nederland aangeplant voor bosbouw.',
    lookalikes: 'Lijkt op fijnspar; de scherpe naalden zijn afgeplat en prikken ook aan de bovenzijde.',
    edibility: 'Niet voor consumptie aanbevolen; naalden, kegels en schors niet eten.',
    history: 'Een belangrijke houtboom in de kustbossen van westelijk Noord-Amerika.',
    lifespan: 'Kan 500 jaar of ouder worden.'
  },
  'zwarte-den': {
    height: 'Meestal 20-35 m.',
    width: 'Kroon ongeveer 8-15 m breed.',
    bark: 'Donkergrijs tot zwartbruin, dik en diep gegroefd.',
    distribution: 'Van nature in berggebieden rond de Middellandse Zee; in Nederland aangeplant.',
    lookalikes: 'Lijkt op grove den; heeft meestal langere, donkerdere naalden en een donkerder schors.',
    edibility: 'Niet voor consumptie aanbevolen; zaden, naalden en schors niet eten.',
    history: 'Veel aangeplant voor bosbouw en op droge, arme gronden in Europa.',
    lifespan: 'Kan enkele honderden jaren oud worden.'
  },
  'corsicaanse-den': {
    height: 'Meestal 30-50 m.',
    width: 'Kroon ongeveer 8-15 m breed.',
    bark: 'Grijsbruin tot zwart, dik en diep gegroefd.',
    distribution: 'Van nature vooral op Corsica en in delen van Zuid-Italië; in Nederland aangeplant.',
    lookalikes: 'Lijkt sterk op zwarte den; de lange, rechte stam en herkomst zijn niet altijd aan een foto te zien.',
    edibility: 'Niet voor consumptie aanbevolen; zaden, naalden en schors niet eten.',
    history: 'De Corsicaanse vorm is buiten het eiland veel aangeplant voor hout en bosbouw.',
    lifespan: 'Kan enkele honderden jaren oud worden.'
  },
  zeeden: {
    height: 'Meestal 20-35 m.',
    width: 'Kroon ongeveer 8-15 m breed.',
    bark: 'Roodbruin, dik en diep gegroefd.',
    distribution: 'Van nature in het westelijke Middellandse Zeegebied; in Nederland aangeplant op beschutte plekken.',
    lookalikes: 'Lijkt op zwarte den; de zeer grote kegels en lange naalden helpen bij herkenning.',
    edibility: 'Niet voor consumptie aanbevolen; de zaden zijn geen gangbaar voedsel. Schors niet eten.',
    history: 'Traditioneel gebruikt voor harswinning en hout in delen van het Middellandse Zeegebied.',
    lifespan: 'Meestal 100-300 jaar.'
  },
  weymouthden: {
    height: 'Meestal 30-50 m.',
    width: 'Kroon ongeveer 8-15 m breed.',
    bark: 'Jong glad en grijsbruin; later donkerder en gegroefd.',
    distribution: 'Van nature in het oosten van Noord-Amerika; in Nederland aangeplant als park- en bosboom.',
    lookalikes: 'Lijkt op andere dennen; de zachte naalden staan meestal met vijf in een bundel.',
    edibility: 'Niet voor consumptie aanbevolen; zaden en schors niet eten.',
    history: 'Historisch een belangrijke houtboom in Noord-Amerika.',
    lifespan: 'Kan 400 jaar of ouder worden.'
  },
  'grove-den': {
    height: 'Meestal 20-35 m.',
    width: 'Kroon ongeveer 6-12 m breed.',
    bark: 'Onderin grijsbruin en gegroefd; bovenin vaak opvallend oranje-rood en afschilferend.',
    distribution: 'Van nature in grote delen van Europa en Noord-Azië, ook in Nederland; veel aangeplant in bossen.',
    lookalikes: 'Lijkt op zwarte den; de oranje-rode bovenschors en kortere blauwgroene naalden onderscheiden haar vaak.',
    edibility: 'Niet voor consumptie aanbevolen; zaden en schors niet eten.',
    history: 'Een van de belangrijkste inheemse naaldbomen van Nederland en een veelgebruikte houtboom.',
    lifespan: 'Kan 500 jaar of ouder worden.'
  },
  douglasspar: {
    height: 'Meestal 30-60 m; in het natuurlijke gebied soms hoger.',
    width: 'Kroon ongeveer 8-15 m breed.',
    bark: 'Jong glad en grijs; later dik, roodbruin en diep gegroefd.',
    distribution: 'Van nature in westelijk Noord-Amerika; in Nederland veel aangeplant voor bosbouw.',
    lookalikes: 'Lijkt op sparren en zilversparren; de drietandige schutbladen steken opvallend uit de hangende kegels.',
    edibility: 'Niet voor consumptie aanbevolen; zaden, kegels en schors niet eten.',
    history: 'Vernoemd naar de Schotse botanicus David Douglas; belangrijk in de Europese bosbouw.',
    lifespan: 'Kan meer dan 1.000 jaar oud worden.'
  },
  taxus: {
    height: 'Meestal 10-20 m; groeit ook als struik of haag.',
    width: 'Vaak 5-10 m breed als boom; snoei bepaalt de breedte sterk.',
    bark: 'Roodbruin en schilferig; de stam kan met de leeftijd hol worden.',
    distribution: 'Van nature in Europa, Noord-Afrika en West-Azië, ook in Nederland; vaak aangeplant in tuinen en op begraafplaatsen.',
    lookalikes: 'Lijkt op andere groenblijvende naaldbomen; het rode zaadrokje rond een zichtbaar zaad is kenmerkend.',
    edibility: 'Zeer giftig: vrijwel alle delen, inclusief zaad en schors, bevatten taxinen. Het rode zaadrokje wordt soms als eetbaar beschreven, maar het zaad erin is zeer giftig; eet daarom geen enkel deel.',
    history: 'Taxussen worden al eeuwen bij kerken en begraafplaatsen geplant; het hout werd vroeger gebruikt voor bogen.',
    lifespan: 'Kan uitzonderlijk 2.000 jaar of ouder worden.'
  },
  leylandcypres: {
    height: 'Ongeknipt vaak 20-30 m; groeit snel.',
    width: 'Een volwassen boom kan 8-15 m breed worden; als haag veel smaller door snoei.',
    bark: 'Roodbruin tot grijsbruin en vezelig, met ondiepe groeven.',
    distribution: 'Een in Groot-Brittannië ontstane hybride; in Nederland vooral aangeplant als haag.',
    lookalikes: 'Lijkt op andere cipressen en levensbomen; de snelle groei en afgeplatte twijgen zijn herkenningspunten.',
    edibility: 'Niet voor consumptie aanbevolen; bladeren, kegels en schors niet eten.',
    history: 'Ontstaan als tuinbouwkundige kruising en vooral bekend geworden als snelgroeiende erfafscheiding.',
    lifespan: 'Meestal enkele tientallen tot ongeveer 100 jaar.'
  },
  wierrookceder: {
    height: 'Meestal 30-50 m in het natuurlijke verspreidingsgebied.',
    width: 'Kroon ongeveer 6-10 m breed.',
    bark: 'Roodbruin, vezelig en diep gegroefd.',
    distribution: 'Van nature in westelijk Noord-Amerika; in Nederland aangeplant in parken en tuinen.',
    lookalikes: 'Lijkt op levensbomen; de afgeplatte twijgen en kleine kegels met snavelvormige schubben helpen onderscheiden.',
    edibility: 'Niet voor consumptie aanbevolen; bladeren, kegels en schors niet eten.',
    history: 'Het aromatische hout wordt in Noord-Amerika traditioneel gebruikt voor onder meer kisten en potloden.',
    lifespan: 'Kan 500 jaar of ouder worden.'
  },
  'californische-cipres': {
    height: 'Meestal 15-25 m.',
    width: 'Kroon vaak 10-20 m breed, vooral bij oude exemplaren.',
    bark: 'Roodbruin en vezelig, met diepe groeven.',
    distribution: 'Van nature op een klein kustgebied bij Monterey in Californië; in Nederland aangeplant als sierboom.',
    lookalikes: 'Lijkt op andere cipressen; de brede, grillige kroon en ronde kegels met dikke schubben vallen op.',
    edibility: 'Niet voor consumptie aanbevolen; schubbladeren, kegels en schors niet eten.',
    history: 'Bekend van de winderige kust bij Monterey; oude bomen krijgen daar vaak een karakteristieke scheve kroon.',
    lifespan: 'Kan enkele honderden jaren oud worden.'
  },
  hinokicipres: {
    height: 'In het natuurlijke gebied tot ongeveer 30-35 m; meestal kleiner in tuinen.',
    width: 'Kroon ongeveer 5-10 m breed.',
    bark: 'Roodbruin, vezelig en in lange stroken afschilferend.',
    distribution: 'Van nature in Japan; in Nederland aangeplant als sierboom.',
    lookalikes: 'Lijkt op andere schijncipressen; stompe schubbladeren en ronde kegels helpen bij herkenning.',
    edibility: 'Niet voor consumptie aanbevolen; bladeren, kegels en schors niet eten.',
    history: 'Het duurzame, geurige hout wordt in Japan gewaardeerd voor traditionele bouw en tempels.',
    lifespan: 'Kan honderden jaren oud worden.'
  },
  schijncipres: {
    height: 'Meestal 20-40 m in het natuurlijke gebied.',
    width: 'Kroon ongeveer 6-12 m breed.',
    bark: 'Roodbruin en vezelig; bij oudere bomen diep gegroefd.',
    distribution: 'Van nature in Oregon en Californië; in Nederland veel aangeplant als sierboom en haag.',
    lookalikes: 'Lijkt op andere cipressen en levensbomen; kleine kegels met uitstekende schubpunten zijn nuttig voor herkenning.',
    edibility: 'Niet voor consumptie aanbevolen; bladeren, kegels en schors niet eten.',
    history: 'Het hout is in Noord-Amerika bekend om zijn duurzaamheid en wordt ook als sierhout gebruikt.',
    lifespan: 'Kan 500 jaar of ouder worden.'
  },
  'chinese-jeneverbes': {
    height: 'Meestal 1-20 m; groeivorm verschilt sterk per variëteit.',
    width: 'Ongeveer 2-10 m; cultivars kunnen veel smaller blijven.',
    bark: 'Grijsbruin en vezelig; bij oudere bomen schilfert zij in smalle stroken.',
    distribution: 'Van nature in Oost-Azië; in Nederland aangeplant als sierstruik of kleine boom.',
    lookalikes: 'Lijkt op gewone jeneverbes en andere sierjeneverbessen; blad kan naaldvormig, schubvormig of beide zijn.',
    edibility: 'Vruchten van siercultivars zijn niet voor consumptie aanbevolen; eet ze niet. Schors niet eten.',
    history: 'In Oost-Azië al lang gebruikt in tuinen en als bron voor bonsai.',
    lifespan: 'Kan enkele honderden jaren oud worden, vooral als bonsai of langzaam groeiende boom.'
  },
  'oosterse-levensboom': {
    height: 'Meestal 10-20 m.',
    width: 'Kroon ongeveer 4-8 m breed.',
    bark: 'Roodbruin en vezelig; bij oudere bomen gegroefd.',
    distribution: 'Van nature in China en Korea; in Nederland aangeplant als sierboom en haag.',
    lookalikes: 'Lijkt op westerse levensboom; de rechtopstaande kegels met haakvormige schubpunten zijn kenmerkend.',
    edibility: 'Niet voor consumptie aanbevolen; bladeren en schors kunnen schadelijk zijn. Eet geen enkel deel.',
    history: 'Veel gebruikt als sierboom in Oost-Aziatische tuinen en als haagplant.',
    lifespan: 'Vaak 100-150 jaar; soms ouder.'
  },
  reuzenlevensboom: {
    height: 'Meestal 30-60 m in het natuurlijke gebied.',
    width: 'Kroon ongeveer 8-15 m breed.',
    bark: 'Roodbruin, dik en vezelig; laat zich bij oudere bomen in lange stroken losmaken.',
    distribution: 'Van nature aan de westkust van Noord-Amerika; in Nederland aangeplant in parken en bossen.',
    lookalikes: 'Lijkt op andere levensbomen; de hangende twijgtoppen en vezelige roodbruine schors helpen bij herkenning.',
    edibility: 'Niet voor consumptie aanbevolen; bladeren, kegels en schors niet eten.',
    history: 'Het hout is van oudsher belangrijk voor inheemse gemeenschappen aan de noordwestkust van Noord-Amerika.',
    lifespan: 'Kan meer dan 1.000 jaar oud worden.'
  }
};

export function createTree(id, name, latin, commonsName, part, features, native = false, photoSearchTerms = []) {
  const reproductivePattern = {
    kegel: /\b(cone|cones|strobilus|strobili)\b/i,
    bes: /\b(female\s+cones?|berries|berry|fruits?|seeds?)\b/i,
    noot: /\b(nuts?|seeds?)\b/i,
    vrucht: /\b(fruits?|berries|nuts?|seeds?)\b/i,
    zaad: /\b(seeds?|fruits?|nuts?)\b/i,
    zaadrok: /\b(arils?|seeds?)\b/i,
    samara: /\b(samaras?|winged\s+seeds?)\b/i
  }[part];
  const searchParts = {
    kegel: ['cones', 'cone'],
    bes: ['berries', 'berry'],
    noot: ['nuts', 'nut'],
    vrucht: ['fruits', 'fruit', 'seeds', 'seed'],
    zaad: ['seeds', 'seed', 'fruit'],
    zaadrok: ['aril', 'arils'],
    samara: ['samaras', 'samara', 'seeds', 'seed']
  }[part];
  const reproductiveStructure = {
    kegel: 'kegels',
    bes: 'besachtige vruchten',
    noot: 'noten',
    vrucht: 'vruchten',
    zaad: 'zaden',
    zaadrok: 'een zaadrok rond het zaad',
    samara: 'gevleugelde splitvruchten'
  }[part];
  const nativeText = native
    ? 'Van nature aanwezig in Nederland; lokaal kan de verspreiding verschillen.'
    : 'In Nederland vooral aangeplant; van nature afkomstig uit andere delen van de wereld.';
  const treeDetails = treeDetailsById[id];
  return {
    id,
    name,
    latin,
    isTree: true,
    size: 'Hoogte en kroonvorm variëren met leeftijd, groeiplaats en snoei.',
    abundance: nativeText,
    rarity: 'De kans om deze soort te zien hangt sterk af van parken, tuinen en bosaanplant.',
    viewing: 'Het hele jaar; blad, naalden, kegels en vruchten zijn per seizoen verschillend zichtbaar.',
    ecosystemRole: 'Biedt structuur en schuil- of nestgelegenheid; zaden en vruchten kunnen voedsel zijn voor dieren.',
    facts: [`De voortplantingsstructuur is herkenbaar aan ${reproductiveStructure}.`],
    story: 'Vergelijk de vorm van de boom met het blad en de voortplantingsstructuur; gebruik meerdere kenmerken samen.',
    ...(treeDetails ? {
      treeDetails: {
        ...treeDetails,
        flowering: id === 'japanse-notenboom'
          ? 'Voorjaar: mannelijke bomen vormen pollenkatjes; vrouwelijke bomen dragen onopvallende zaadknoppen aan lange steeltjes.'
          : 'Voorjaar; de kleine mannelijke pollen- en vrouwelijke zaadkegels zijn geen opvallende bloemen.',
        identification: 'Combineer de vorm van de boom, de aanhechting en vorm van de bladeren of naalden en de kegels of zaden. Gebruik meerdere kenmerken; een foto alleen is niet altijd voldoende.'
      }
    } : {}),
    features,
    photoSearchTerms,
    photoGroups: [
      {
        label: 'Boom',
        searchTerms: [`${latin} tree`, commonsName],
        matchPattern: /\b(tree|trees|trunk|bark)\b/i
      },
      {
        label: 'Blad',
        searchTerms: ['needles', 'leaves', 'leaf'].flatMap(term => [`${latin} ${term}`, `${commonsName} ${term}`]),
        matchPattern: /\b(needle|needles|leaf|leaves|foliage)\b/i
      },
      {
        label: part[0].toUpperCase() + part.slice(1),
        searchTerms: searchParts.flatMap(term => [`${latin} ${term}`, `${commonsName} ${term}`]),
        matchPattern: reproductivePattern
      }
    ]
  };
}

export const treeSet = {
  id: 'bomen-1',
  name: 'Bomen 1',
  species: [
    createTree('japanse-notenboom', 'Japanse notenboom', 'Ginkgo biloba', 'Ginkgo', 'zaad', [
      'Blad waaiervormig, vaak met een duidelijke inkeping en nerven die vanaf de bladsteel uiteenlopen.',
      'In de herfst kleurt het blad opvallend goudgeel; de soort verliest zijn blad.'
    ]),
    createTree('slangenden', 'Slangenden', 'Araucaria araucana', 'Monkey puzzle tree', 'kegel', [
      'Stevige, driehoekige bladeren staan dicht opeen en bedekken takken en stam.',
      'De takken groeien in duidelijke etages; volwassen bomen dragen grote bolvormige kegels.'
    ]),
    createTree('jeneverbes', 'Jeneverbes', 'Juniperus communis', 'Common juniper', 'bes', [
      'Stekelige naalden staan meestal in kransen van drie en hebben aan de bovenzijde een lichte band.',
      'De vrouwelijke struiken dragen blauwzwarte, besachtige kegels die langzaam rijpen.'
    ], true),
    createTree('watercipres', 'Watercipres', 'Metasequoia glyptostroboides', 'Dawn redwood', 'kegel', [
      'Zachte, platte naalden staan tegenover elkaar aan de twijgen.',
      'Een bladverliezende naaldboom: de naalden verkleuren in de herfst en vallen af.'
    ]),
    createTree('mammoetboom', 'Mammoetboom', 'Sequoiadendron giganteum', 'Giant sequoia', 'kegel', [
      'De roodbruine bast is dik en vezelig; de kleine schubachtige bladeren liggen dicht tegen de twijgen.',
      'De kroon is breed en kegelvormig; de soort kan uitzonderlijk groot en oud worden.'
    ]),
    createTree('reuzenzilverspar', 'Reuzenzilverspar', 'Abies grandis', 'Grand fir', 'kegel', [
      'Platte naalden staan in twee rijen en zijn aan de onderzijde voorzien van lichte strepen.',
      'De rechtopstaande kegels vallen uiteen aan de boom; schubben en zaden vallen op de grond.'
    ]),
    createTree('moerascipres', 'Moerascipres', 'Taxodium distichum', 'Bald cypress', 'kegel', [
      'Fijne, zachte naalden staan in twee rijen op de zijtakjes.',
      'Een bladverliezende naaldboom die in de herfst vaak roestbruin kleurt; kan wortelknieën vormen op natte bodem.'
    ]),
    createTree('gewone-zilverspar', 'Gewone zilverspar', 'Abies alba', 'European silver fir', 'kegel', [
      'Platte naalden hebben aan de onderzijde twee lichte strepen en vaak een ingesneden of stompe top.',
      'De kegels staan rechtop op de takken en vallen uiteen terwijl ze nog aan de boom zitten.'
    ]),
    createTree('nordmannspar', 'Nordmannspar', 'Abies nordmanniana', 'Nordmann fir', 'kegel', [
      'Donkergroene, platte naalden staan rondom de twijg en hebben vaak een afgeronde top.',
      'De kegels staan rechtop in de kroon; de soort wordt veel als kerstboom aangeplant.'
    ]),
    createTree('atlasceder', 'Atlasceder', 'Cedrus atlantica', 'Atlas cedar', 'kegel', [
      'Naalden staan in dichte bundels op korte loten; jonge twijgen kunnen blauwgroen zijn.',
      'De tonvormige kegels staan rechtop op de takken en vallen bij rijping uiteen.'
    ]),
    createTree('japanse-lariks', 'Japanse lariks', 'Larix kaempferi', 'Japanese larch', 'kegel', [
      'Zachte naalden staan in bundels op korte loten en afzonderlijk aan lange scheuten.',
      'De naalden kleuren in de herfst geel en vallen af; kleine kegels blijven vaak langer zichtbaar.'
    ]),
    createTree('europese-lariks', 'Europese lariks', 'Larix decidua', 'European larch', 'kegel', [
      'Zachte, lichtgroene naalden staan in bundels op korte loten.',
      'De naalden vallen in de herfst af; de kleine kegels blijven soms meerdere jaren aan de takken.'
    ]),
    createTree('servische-spar', 'Servische spar', 'Picea omorika', 'Serbian spruce', 'kegel', [
      'De smalle kroon en sierlijk afhangende takken geven de boom een slanke vorm.',
      'Platte naalden hebben aan de onderzijde twee lichte strepen; de kegels hangen aan de takken.'
    ]),
    createTree('fijnspar', 'Fijnspar', 'Picea abies', 'Norway spruce', 'kegel', [
      'Korte, scherpe naalden staan rondom de twijg; de twijgen voelen ruw aan.',
      'De lange kegels hangen naar beneden; de takken hangen bij oudere bomen vaak af.'
    ]),
    createTree('blauwspar', 'Blauwspar', 'Picea pungens', 'Blue spruce', 'kegel', [
      'De stijve, scherpe naalden zijn vaak blauw- tot grijsgroen en staan rondom de twijg.',
      'De kroon is kegelvormig en de cilindrische kegels hangen aan de takken.'
    ]),
    createTree('sitkaspar', 'Sitkaspar', 'Picea sitchensis', 'Sitka spruce', 'kegel', [
      'De stijve naalden zijn scherp en afgeplat; ze staan rondom de twijg.',
      'De kegels zijn langwerpig en hangen omlaag; de soort groeit van nature aan de Pacifische kust.'
    ]),
    createTree('zwarte-den', 'Zwarte den', 'Pinus nigra', 'Black pine', 'kegel', [
      'Donkergroene, stevige naalden staan meestal per twee in een bundel.',
      'De schors wordt bij oudere bomen donker en diep gegroefd; de kegels zijn houtig.'
    ]),
    createTree('corsicaanse-den', 'Corsicaanse den', 'Pinus nigra subsp. laricio', 'Corsican pine', 'kegel', [
      'Lange, stevige naalden staan per twee in een bundel en vormen vaak een open kroon.',
      'De stam is bij oudere bomen hoog en recht; de kegels zijn houtig en eivormig.'
    ], false, ['Pinus nigra']),
    createTree('zeeden', 'Zeeden', 'Pinus pinaster', 'Maritime pine', 'kegel', [
      'Lange, stevige naalden staan per twee en zijn vaak gebogen.',
      'De grote, houtige kegels hebben stevige schubben; de soort is aangepast aan kustgebieden.'
    ]),
    createTree('weymouthden', 'Weymouthden', 'Pinus strobus', 'Eastern white pine', 'kegel', [
      'De zachte, dunne naalden staan meestal per vijf in een bundel.',
      'De lange, smalle kegels hangen aan de takken en bevatten gevleugelde zaden.'
    ]),
    createTree('grove-den', 'Grove den', 'Pinus sylvestris', 'Scots pine', 'kegel', [
      'Blauwgroene naalden staan per twee in een bundel en zijn vaak licht gedraaid.',
      'De bovenste stam en takken kleuren bij oudere bomen vaak oranje-rood.'
    ], true),
    createTree('douglasspar', 'Douglasspar', 'Pseudotsuga menziesii', 'Douglas fir', 'kegel', [
      'Zachte, platte naalden staan rondom de twijg en verspreiden bij wrijven een harsachtige geur.',
      'De hangende kegels hebben opvallende drietandige schutbladen die tussen de schubben uitsteken.'
    ]),
    createTree('taxus', 'Taxus', 'Taxus baccata', 'English yew', 'zaadrok', [
      'Donkergroene, platte naalden staan in twee rijen; de onderzijde is lichter groen.',
      'Het zaad zit in een rood, vlezig zaadrokje; bijna alle andere delen van de plant zijn giftig.'
    ], true),
    createTree('leylandcypres', 'Leylandcypres', 'Cuprocyparis leylandii', 'Leyland cypress', 'kegel', [
      'Kleine schubvormige bladeren liggen dicht tegen de afgeplatte twijgen.',
      'De dichte, snelgroeiende kroon wordt vaak als haag gebruikt; de kleine kegels zijn rond.'
    ]),
    createTree('wierrookceder', 'Wierrookceder', 'Calocedrus decurrens', 'Incense cedar', 'kegel', [
      'De schubvormige bladeren liggen in afgeplatte, waaiervormige twijgen.',
      'De kleine kegels openen met enkele opvallende schubben en doen denken aan een eendensnavel.'
    ]),
    createTree('californische-cipres', 'Californische cipres', 'Cupressus macrocarpa', 'Monterey cypress', 'kegel', [
      'De schubvormige bladeren staan dicht op de twijgen en geven bij kneuzen een sterke geur af.',
      'Oudere exemplaren krijgen vaak een brede, grillige kroon; de ronde kegels hebben dikke schubben.'
    ]),
    createTree('hinokicipres', 'Hinokicipres', 'Chamaecyparis obtusa', 'Hinoki cypress', 'kegel', [
      'De afgeplatte twijgen dragen stompe schubbladeren met vaak een lichte tekening aan de onderzijde.',
      'De kleine, ronde kegels bestaan uit enkele dikke schubben.'
    ]),
    createTree('schijncipres', 'Schijncipres', 'Chamaecyparis lawsoniana', 'Lawson cypress', 'kegel', [
      'De afgeplatte twijgen dragen kleine schubbladeren; de onderzijde heeft vaak witte markeringen.',
      'De kleine, ronde kegels hebben meestal enkele duidelijk uitstekende schubpunten.'
    ]),
    createTree('chinese-jeneverbes', 'Chinese jeneverbes', 'Juniperus chinensis', 'Chinese juniper', 'bes', [
      'Het blad kan bestaan uit priemende naalden, schubben of beide, afhankelijk van leeftijd en cultivar.',
      'Vrouwelijke planten dragen blauwzwarte, besachtige kegels; de soort kent veel uiteenlopende vormen.'
    ]),
    createTree('oosterse-levensboom', 'Oosterse levensboom', 'Platycladus orientalis', 'Oriental arborvitae', 'kegel', [
      'De schubvormige bladeren liggen in verticale waaiers en hebben vaak een aromatische geur.',
      'De kleine kegels staan rechtop en hebben opvallende, haakvormige schubpunten.'
    ]),
    createTree('reuzenlevensboom', 'Reuzenlevensboom', 'Thuja plicata', 'Western red cedar', 'kegel', [
      'Afgeplatte twijgen dragen overlappende schubbladeren; de onderzijde heeft vaak lichte vlakken.',
      'De vezelige roodbruine bast en hangende twijgtoppen zijn kenmerkend voor oudere bomen.'
    ])
  ]
};
