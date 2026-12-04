export function createPlant(id, name, latin, details, features, photoSearchTerms = []) {
  const plantDetails = { ...details, history: details.history || details.story };
  return {
    id,
    name,
    latin,
    isPlant: true,
    family: details.family,
    size: details.growthForm,
    abundance: details.distribution,
    rarity: details.rarity,
    viewing: details.flowering,
    ecosystemRole: details.ecosystemRole,
    facts: [details.fact],
    story: details.story,
    features,
    plantDetails,
    photoSearchTerms,
    photos: []
  };
}

export const plantSet = {
  id: 'planten-1',
  name: 'Planten 1',
  species: [
    createPlant('hop', 'Hop', 'Humulus lupulus', {
      growthForm: 'Meerjarige, rechtswindende klimplant; stengels kunnen meerdere meters lang worden.',
      height: 'Ranken meestal 3-6 m lang; de plant groeit omhoog langs steun.',
      edibility: 'Hopbellen worden als smaakstof gebruikt; jonge scheuten worden soms gegeten. Pluk of eet geen wilde plant zonder zekere determinatie.',
      medicinalUse: 'Hop wordt traditioneel als rustgevend kruid gebruikt, maar is geen bewezen zelfbehandeling. Het kan slaperigheid versterken; overleg bij medicijngebruik met arts of apotheker.',
      history: 'Hopbellen worden al eeuwen gebruikt bij het brouwen van bier. De teelt van hop werd in Europa in de middeleeuwen belangrijk.',
      leaves: 'Tegenoverstaande, ruwe bladeren met meestal drie tot vijf gelobde delen en een hartvormige voet.',
      flower: 'Mannelijke bloemen staan in pluimen; vrouwelijke bloemen vormen hangende, kegelachtige hopbellen.',
      habitat: 'Voedselrijke, vochtige bosranden, struwelen en oevers.',
      flowering: 'Juli-september; de vrouwelijke hopbellen rijpen later in de zomer.',
      distribution: 'Inheems en plaatselijk ook aangeplant; verspreid in Nederland.',
      rarity: 'Vrij algemeen op geschikte groeiplaatsen.',
      lookalikes: 'Andere klimplanten; let op de ruwe stengel, tegenoverstaande handvormige bladeren en hopbellen.',
      ecosystemRole: 'Biedt dekking en voedsel; de bloemen worden door insecten bezocht.',
      fact: 'Hop is tweehuizig: mannelijke en vrouwelijke bloemen groeien meestal aan verschillende planten.',
      story: 'De vrouwelijke hopbellen worden gebruikt bij het brouwen, maar zijn vooral een opvallend herkenningskenmerk.'
    }, [
      'De stengel windt zich om steun en voelt ruw aan.',
      'De bladeren staan tegenover elkaar en hebben een grof gezaagde rand.',
      'Vrouwelijke planten dragen groene, kegelvormige hopbellen.'
    ], ['common hop']),
    createPlant('melganzenvoet', 'Melganzenvoet', 'Chenopodium album', {
      growthForm: 'Eenjarige, rechtopstaande plant; vaak 30-150 cm hoog.',
      height: 'Meestal 30-150 cm.',
      edibility: 'Jonge bladeren worden traditioneel gekookt gegeten; rauwe of grote hoeveelheden zijn niet aan te raden. Verwar de plant niet met andere soorten.',
      medicinalUse: 'Geen goed onderbouwde medicinale werking bekend; gebruik de plant niet als geneesmiddel.',
      history: 'Melganzenvoet werd op akkers vaak als onkruid gezien, maar jonge bladeren en zaden zijn historisch ook als voedsel gebruikt.',
      leaves: 'Bladeren zijn variabel van vorm, meestal ruitvormig tot langwerpig; jonge delen kunnen meelachtig berijpt zijn.',
      flower: 'Kleine groenige bloemen staan in dichte, vertakte kluwens aan de stengeltop en in de bladoksels.',
      habitat: 'Open, omgewerkte en voedselrijke grond, zoals akkers, tuinen en bermen.',
      flowering: 'Juni-oktober.',
      distribution: 'Wijdverspreid in Nederland op verstoorde, voedselrijke grond.',
      rarity: 'Algemeen.',
      lookalikes: 'Andere ganzenvoeten en melde-soorten; bladkleur en vorm variëren sterk, dus bekijk ook de bloeiwijzen.',
      ecosystemRole: 'Pionierplant die snel kale grond bedekt; zaden zijn voedsel voor vogels.',
      fact: 'De soort vormt veel kleine zaden die lang in de bodem kunnen overleven.',
      story: 'Melganzenvoet verschijnt vaak op plekken waar de bodem pas is omgewerkt.'
    }, [
      'De bladeren verschillen in vorm; de onderste zijn vaak breed en hoekig.',
      'Jonge bladeren en stengeldelen kunnen een wit, meelachtig laagje hebben.',
      'De kleine groene bloemen vormen dichte pluimen.'
    ], ['lambsquarters']),
    createPlant('grote-brandnetel', 'Grote brandnetel', 'Urtica dioica', {
      growthForm: 'Overblijvende, rechtopstaande plant; vaak 50-150 cm hoog en groeiend in groepen.',
      height: 'Meestal 50-150 cm.',
      edibility: 'Jonge bladeren worden na verhitting gegeten; rauw kunnen brandharen de huid irriteren. Alleen gebruiken na zekere determinatie.',
      medicinalUse: 'Traditioneel gebruikt bij lichte gewrichts- en urinewegklachten; bewijs voor werkzaamheid is beperkt. Geen vervanging voor medische zorg.',
      history: 'Brandnetelvezels werden vroeger gebruikt voor textiel en touw; jonge bladeren dienden ook als voedsel.',
      leaves: 'Tegenoverstaande, langwerpige bladeren met een hartvormige voet, gezaagde rand en brandharen.',
      flower: 'Kleine groenige bloemen hangen in vertakte trossen uit de bladoksels.',
      habitat: 'Voedselrijke, vochtige bermen, ruigten, oevers en bosranden.',
      flowering: 'Juni-oktober.',
      distribution: 'Wijdverspreid in Nederland.',
      rarity: 'Algemeen, vooral op stikstofrijke grond.',
      lookalikes: 'Dovenetels hebben vergelijkbare bladeren maar geen brandharen en vaak opvallende lipbloemen.',
      ecosystemRole: 'Voedselplant voor rupsen van onder andere dagvlinders en biedt dekking aan kleine dieren.',
      fact: 'De brandharen geven bij aanraking stoffen af die een tijdelijke prikkelende huidreactie veroorzaken.',
      story: 'Een dichte brandnetelruigte kan waardevol leefgebied zijn voor insecten, ook al wordt de plant vaak gemeden.'
    }, [
      'De tegenoverstaande bladeren hebben een grof gezaagde rand.',
      'Stengel en bladeren zijn bezet met brandharen.',
      'De onopvallende bloemen hangen in lange trossen.'
    ], ['stinging nettle']),
    createPlant('spiesmelde', 'Spiesmelde', 'Atriplex prostrata', {
      growthForm: 'Eenjarige, vertakte plant; meestal 30-100 cm hoog.',
      height: 'Meestal 30-100 cm.',
      edibility: 'Gebruik als wilde groente is niet goed genoeg onderbouwd voor deze soort; niet eten op basis van alleen een foto.',
      medicinalUse: 'Geen goed onderbouwde medicinale werking bekend; niet gebruiken als geneesmiddel.',
      history: 'De naam verwijst naar de spiesvormige bladvoet. Spiesmelde groeit vaak op kale, voedselrijke oevers en kustgrond.',
      leaves: 'De bladvoet heeft vaak twee naar buiten gerichte lobben, waardoor het blad spiesvormig oogt.',
      flower: 'Kleine groenige bloemen staan in vertakte kluwens; de vrouwelijke bloemen hebben opvallende schutblaadjes.',
      habitat: 'Vochtige, voedselrijke grond, slikoevers, dijken en plekken met invloed van zout water.',
      flowering: 'Juli-oktober.',
      distribution: 'Verspreid in Nederland, vooral langs kust en water.',
      rarity: 'Vrij algemeen op geschikte natte en voedselrijke standplaatsen.',
      lookalikes: 'Andere melde-soorten; de spiesvormige bladvoet en groeiplaats helpen bij herkenning.',
      ecosystemRole: 'Pionier op kale oevers en kwelders; zaden worden door vogels gegeten.',
      fact: 'De vorm van de bladeren kan binnen één plant sterk verschillen.',
      story: 'Spiesmelde kan goed groeien op oevers waar zoet en brak water elkaar beïnvloeden.'
    }, [
      'Veel bladeren hebben een spiesvormige voet met twee zijlobben.',
      'De stengel is vaak vertakt en soms rood aangelopen.',
      'De kleine bloemen staan in groene, compacte kluwens.'
    ], ['spear-leaved orache']),
    createPlant('kroontjeskruid', 'Kroontjeskruid', 'Euphorbia helioscopia', {
      growthForm: 'Eenjarige, rechtopstaande plant; meestal 10-40 cm hoog.',
      height: 'Meestal 10-40 cm.',
      edibility: 'Niet eetbaar. Het witte melksap is irriterend en kan huid en ogen beschadigen.',
      medicinalUse: 'Niet medicinaal gebruiken: het melksap kan schadelijk zijn en er is geen veilige zelfzorgtoepassing.',
      history: 'Kroontjeskruid is al lang bekend als akkeronkruid; de Nederlandse naam verwijst naar de kroonvormige bloeiwijze.',
      leaves: 'De omgekeerd eironde bladeren staan verspreid aan de stengel en zijn aan de top fijn getand.',
      flower: 'Geelgroene schijnbloemen staan in een scherm; de klierhoorntjes zijn halvemaanvormig.',
      habitat: 'Akkerland, moestuinen en andere open, voedselrijke grond.',
      flowering: 'April-oktober.',
      distribution: 'Wijdverspreid in Nederland, vooral op bewerkte grond.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Andere wolfsmelksoorten; let op de schermvormige bloeiwijze en de fijn getande bladeren.',
      ecosystemRole: 'Bloemen leveren nectar aan kleine insecten; de plant groeit vaak als akkeronkruid.',
      fact: 'Bij beschadiging komt wit melksap vrij dat huid en ogen kan irriteren.',
      story: 'De naam verwijst naar de geelgroene bloeiwijze die als een klein kroontje boven de plant staat.'
    }, [
      'De stengel vertakt bovenaan in een opvallend scherm.',
      'De gele schutbladeren omringen kleine geelgroene schijnbloemen.',
      'Bij beschadiging verschijnt wit melksap; vermijd contact met ogen en huid.'
    ], ['sun spurge']),
    createPlant('klimop', 'Klimop', 'Hedera helix', {
      growthForm: 'Wintergroene, houtige klimplant die met hechtwortels omhoog klimt; kan ook als bodembedekker groeien.',
      height: 'Kruipend meestal 20-30 cm hoog; klimmende stengels kunnen circa 20 m of hoger reiken.',
      edibility: 'Niet eetbaar; vooral de bessen zijn giftig en kunnen ernstige maag-darmklachten veroorzaken.',
      medicinalUse: 'Gestandaardiseerde klimopbladextracten zitten in sommige hoestmiddelen; gebruik geen rauwe plant of zelfgemaakt extract.',
      history: 'Klimop werd al in de oudheid gebruikt als wintergroene versiering en symbool. Het is geen parasiet: de hechtwortels dienen alleen als steun.',
      leaves: 'Jonge klimtakken hebben vaak gelobde bladeren; bloeiende takken dragen meestal ongedeelde, eironde bladeren.',
      flower: 'Kleine geelgroene bloemen staan in bolvormige schermen; later ontstaan blauwzwarte bessen.',
      habitat: 'Bossen, heggen, muren en boomstammen, meestal op beschutte plekken.',
      flowering: 'September-november; de bessen rijpen in de winter.',
      distribution: 'Inheems en algemeen in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Andere groenblijvende klimplanten; de afwisseling tussen gelobde en ongedeelde bladeren is kenmerkend.',
      ecosystemRole: 'De late bloemen zijn een belangrijke nectarbron; dichte klimop biedt schuil- en nestgelegenheid.',
      fact: 'Klimop gebruikt bomen als steun en parasiteert er niet op.',
      story: 'De plant bloeit laat in het jaar, wanneer veel andere nectarbronnen al verdwenen zijn.'
    }, [
      'De stengels hechten zich met korte worteltjes aan de ondergrond.',
      'Bladeren aan niet-bloeiende takken zijn vaak gelobd; bloeiende takken hebben ongedeelde bladeren.',
      'In de herfst verschijnen bolvormige schermen met kleine geelgroene bloemen.'
    ], ['English ivy']),
    createPlant('grote-weegbree', 'Grote weegbree', 'Plantago major', {
      growthForm: 'Overblijvende plant die een lage bladrozet vormt; bloemstengels worden vaak 10-40 cm hoog.',
      height: 'Bladrozet laag bij de grond; bloemstengels meestal 10-40 cm.',
      edibility: 'Jonge bladeren zijn na verhitting eetbaar, maar oudere bladeren zijn taai. Alleen plukken op schone plekken en na zekere determinatie.',
      medicinalUse: 'Bladeren zijn traditioneel uitwendig gebruikt bij kleine huidirritaties; bewijs is beperkt. Gebruik geen wilde plant op open wonden.',
      history: 'Grote weegbree verspreidde zich met mensen langs wegen en paden; in Noord-Amerika werd hij daarom ook “white man’s foot” genoemd.',
      leaves: 'Brede, eironde bladeren met lange bladstelen en meerdere duidelijke, boogvormige nerven.',
      flower: 'Kleine bloemen staan dicht opeen in een lange, smalle aar.',
      habitat: 'Paden, gazons, erven en andere regelmatig betreden of verdichte grond.',
      flowering: 'Mei-oktober.',
      distribution: 'Wijdverspreid in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Andere weegbree-soorten; de brede bladeren onderscheiden haar van smalle weegbree.',
      ecosystemRole: 'Bloemen worden door kleine insecten bezocht; de zaden verspreiden zich onder meer via modder aan schoenen.',
      fact: 'De bladeren kunnen plat tegen de grond groeien en zo betreding goed verdragen.',
      story: 'Grote weegbree komt vaak voor langs paden en groeit ook op plekken waar weinig andere planten standhouden.'
    }, [
      'De brede bladeren groeien vanuit een rozet en hebben opvallende parallelle nerven.',
      'De bloemstengel is vrijwel bladloos.',
      'De kleine bloemen vormen een lange, compacte aar.'
    ], ['broadleaf plantain']),
    createPlant('schijfkamille', 'Schijfkamille', 'Matricaria discoidea', {
      growthForm: 'Laagblijvende, sterk vertakte eenjarige plant; meestal 5-30 cm hoog.',
      height: 'Meestal 5-30 cm.',
      edibility: 'De aromatische bloemhoofdjes zijn traditioneel soms in infusies gebruikt; dit is geen advies om wilde planten te plukken of te drinken.',
      medicinalUse: 'Traditioneel als kruidenaftreksel gebruikt, maar werkzaamheid is niet goed aangetoond. Kamilleachtigen kunnen allergische reacties geven.',
      history: 'Schijfkamille verspreidde zich vanuit Noord-Amerika naar Europa en werd een algemene plant van betreden paden.',
      leaves: 'Fijn verdeeld en veervormig, met smalle lijnvormige slippen.',
      flower: 'De kegelvormige bloemhoofdjes zijn geelgroen en hebben geen witte lintbloemen.',
      habitat: 'Betreden paden, erven, stoepen en andere open, verdichte grond.',
      flowering: 'Mei-september, soms langer bij zacht weer.',
      distribution: 'Wijdverspreid in Nederland.',
      rarity: 'Algemeen op betreden plaatsen.',
      lookalikes: 'Andere kamilles; de kegelvormige gele bloemhoofdjes zonder witte lintbloemen zijn onderscheidend.',
      ecosystemRole: 'Bloemhoofdjes bieden voedsel aan kleine insecten; de plant koloniseert open bodem.',
      fact: 'De bloemhoofdjes verspreiden bij kneuzing een herkenbare zoet-aromatische geur.',
      story: 'Schijfkamille is aangepast aan plekken waar de bodem vaak wordt betreden.'
    }, [
      'De bladeren zijn fijn en veervormig ingesneden.',
      'De bloemhoofdjes zijn kegelvormig en missen witte lintbloemen.',
      'De plant ruikt aromatisch wanneer de bloemhoofdjes worden gekneusd.'
    ], ['pineappleweed']),
    createPlant('kraailook', 'Kraailook', 'Allium vineale', {
      growthForm: 'Overblijvende bolplant; bloemstengels zijn meestal 30-100 cm hoog.',
      height: 'Meestal 30-100 cm.',
      edibility: 'Bladeren en bollen hebben een ui-achtige geur en zijn als voedsel gebruikt; verwarring met andere bolgewassen kan gevaarlijk zijn. Niet wild plukken zonder deskundige determinatie.',
      medicinalUse: 'Geen bewezen medicinale werking voor zelfzorg; niet gebruiken als vervanging voor behandeling.',
      history: 'Kraailook werd plaatselijk als wilde smaakmaker gebruikt. De bolletjes in de bloeiwijze zorgen voor verspreiding.',
      leaves: 'Smalle, holle bladeren groeien vooral onderaan en ruiken bij kneuzing naar ui of knoflook.',
      flower: 'De bolvormige bloeiwijze draagt kleine bloemen en vaak ook broedbolletjes.',
      habitat: 'Graslanden, bermen, dijken en open plekken op droge tot matig vochtige grond.',
      flowering: 'Juni-augustus.',
      distribution: 'Verspreid in Nederland, vooral op voedselrijke graslanden en dijken.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Andere looksoorten; de holle bladeren en broedbolletjes in de bloeiwijze helpen bij herkenning.',
      ecosystemRole: 'De bloemen trekken insecten aan; de broedbolletjes helpen de plant zich vegetatief te verspreiden.',
      fact: 'De bloeiwijze kan vooral uit kleine broedbolletjes bestaan en weinig bloemen bevatten.',
      story: 'Kraailook verspreidt zich zowel via zaden als via kleine bolletjes boven in de bloeiwijze.'
    }, [
      'De smalle bladeren zijn hol en ruiken ui-achtig bij kneuzing.',
      'De rechte stengel eindigt in een bolvormige bloeiwijze.',
      'Tussen de bloemen kunnen roodachtige broedbolletjes zitten.'
    ], ['crow garlic']),
    createPlant('grote-keverorchis', 'Grote keverorchis', 'Neottia ovata', {
      growthForm: 'Overblijvende, bladgroene orchidee; meestal 20-60 cm hoog.',
      height: 'Meestal 20-60 cm.',
      edibility: 'Niet voor consumptie; laat wilde orchideeën staan en beschadig de groeiplaats niet.',
      medicinalUse: 'Geen veilige of goed onderbouwde medicinale toepassing bekend; niet gebruiken.',
      history: 'De soort werd vroeger Listera ovata genoemd. De naam keverorchis verwijst naar de insecten die de kleine bloemen bezoeken.',
      leaves: 'Twee brede, tegenoverstaande bladeren staan halverwege de stengel.',
      flower: 'Veel kleine geelgroene bloemen vormen samen een losse, langgerekte tros.',
      habitat: 'Lichte loofbossen, bosranden en soms kruidenrijke graslanden.',
      flowering: 'Mei-juli.',
      distribution: 'Verspreid in Nederland op geschikte, vaak kalkrijke standplaatsen.',
      rarity: 'Plaatselijk algemeen, maar niet overal aanwezig.',
      lookalikes: 'Andere orchideeën met groene bloemen; de twee tegenoverstaande stengelbladeren zijn opvallend.',
      ecosystemRole: 'De bloemen worden door kleine insecten bestoven.',
      fact: 'De soort werd vroeger vaak Listera ovata genoemd.',
      story: 'De kleine bloemen vallen minder op dan de twee grote bladeren aan de stengel.'
    }, [
      'De plant heeft meestal precies twee brede, tegenoverstaande stengelbladeren.',
      'De kleine bloemen zijn geelgroen en staan in een lange tros.',
      'De slanke stengel groeit uit een wortelstok.'
    ], ['common twayblade', 'Listera ovata']),
    createPlant('kalmoes', 'Kalmoes', 'Acorus calamus', {
      growthForm: 'Overblijvende moerasplant met een stevige wortelstok; bladeren worden vaak 60-120 cm lang.',
      height: 'Bladeren en bloemstengels meestal 60-120 cm.',
      edibility: 'Niet aanbevolen als voedsel. De wortelstok kan stoffen bevatten die gezondheidsrisico’s geven.',
      medicinalUse: 'Historisch als aromatisch en medicinaal kruid gebruikt, maar sommige planten bevatten beta-asaron. Niet innemen of zelfmediceren.',
      history: 'Kalmoes werd als geurige en geneeskrachtige plant verhandeld en aangeplant; de herkomst van Nederlandse populaties verschilt.',
      leaves: 'Lange, zwaardvormige bladeren groeien in waaiers en hebben een duidelijke middennerf.',
      flower: 'De groenige bloeikolf staat schuin aan de zijkant van een bladachtige bloemstengel.',
      habitat: 'Ondiepe oevers, moerassen en sloten met stilstaand of langzaam stromend water.',
      flowering: 'Juni-juli.',
      distribution: 'Verspreid langs water; de herkomst van Nederlandse populaties is niet overal zeker.',
      rarity: 'Plaatselijk algemeen langs geschikte oevers.',
      lookalikes: 'Lisdodden en andere oeverplanten; kalmoes heeft zwaardvormige bladeren en een zijdelings geplaatste bloeikolf.',
      ecosystemRole: 'De dichte bladeren bieden structuur en schuilgelegenheid aan kleine waterdieren.',
      fact: 'De wortelstok en bladeren verspreiden bij kneuzing een aromatische geur.',
      story: 'Kalmoes groeit met de wortelstok in de oeverbodem en kan daar dichte pollen vormen.'
    }, [
      'De lange, zwaardvormige bladeren staan in dichte waaiers.',
      'De bloeikolf lijkt uit de zijkant van een bladachtige stengel te komen.',
      'De plant groeit met stevige wortelstokken in ondiep water.'
    ], ['sweet flag']),
    createPlant('grote-egelskop', 'Grote egelskop', 'Sparganium erectum', {
      growthForm: 'Overblijvende, hoog opgaande oeverplant; vaak 50-150 cm hoog.',
      height: 'Meestal 50-150 cm.',
      edibility: 'Niet als voedsel aanbevolen; pluk geen oeverplanten uit natuurgebieden.',
      medicinalUse: 'Geen goed onderbouwde medicinale werking bekend; niet gebruiken als geneesmiddel.',
      history: 'De naam egelskop verwijst naar de stekelige, ronde vruchthoofdjes die na de bloei ontstaan.',
      leaves: 'Lange, stevige bladeren staan rechtop of steken vanuit de oever het water in.',
      flower: 'De vertakte bloeiwijze draagt ronde bloemhoofdjes; vrouwelijke hoofdjes staan meestal lager dan de mannelijke.',
      habitat: 'Ondiepe sloten, plassen, moerassen en langzaam stromende wateren.',
      flowering: 'Juni-augustus.',
      distribution: 'Wijdverspreid in Nederland aan zoete wateren.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Andere egelskopsoorten en lisdodden; de vertakte bloeiwijze met ronde hoofdjes is kenmerkend.',
      ecosystemRole: 'Vormt oevervegetatie en biedt beschutting aan waterdieren.',
      fact: 'Na de bloei ontwikkelen de vrouwelijke bloemhoofdjes stekelige, egelachtige vruchten.',
      story: 'De ronde vruchtgroepen geven de plant in de nazomer zijn karakteristieke silhouet.'
    }, [
      'De hoge stengel vertakt bij de bloeiwijze.',
      'De bolvormige bloemhoofdjes staan in groepen langs de takken.',
      'De bladeren en stengels groeien vanuit ondiep water of een natte oever.'
    ], ['branched bur-reed']),
    createPlant('kruisdistel', 'Kruisdistel', 'Eryngium campestre', {
      growthForm: 'Stevige, vertakte, overblijvende plant; vaak 20-60 cm hoog.',
      height: 'Meestal 20-60 cm.',
      edibility: 'De wortel werd historisch soms gekonfijt, maar dit is geen advies om wilde planten te oogsten of te eten.',
      medicinalUse: 'Er zijn traditionele toepassingen beschreven, maar geen reden om de plant zelf medicinaal te gebruiken; werkzaamheid en veiligheid zijn niet vastgesteld.',
      history: 'De wortel van kruisdistel werd vroeger soms als snoepgoed gekonfijt. De stekelige plant werd ook als sierplant gebruikt.',
      leaves: 'Leerachtige, diep ingesneden bladeren met stijve, stekelige punten.',
      flower: 'Kleine witgroene bloemen zitten in compacte hoofdjes met stekelige schutbladen.',
      habitat: 'Droge, zonnige graslanden, duinen, bermen en kalkrijke grond.',
      flowering: 'Juli-september.',
      distribution: 'Plaatselijk in Nederland, vooral in de duinen en op droge kalkrijke grond.',
      rarity: 'Lokaal en verspreid; minder algemeen buiten geschikte droge gebieden.',
      lookalikes: 'Andere distels; kruisdistel heeft stijve, blauwgroene vertakkingen en kleine bolvormige hoofdjes.',
      ecosystemRole: 'Bloemen leveren nectar aan insecten; de plant is aangepast aan droge, schrale standplaatsen.',
      fact: 'Ondanks het distelachtige uiterlijk hoort kruisdistel bij de schermbloemenfamilie.',
      story: 'De stekelige, blauwgroene plant kan in droge graslanden een opvallend vertakt silhouet vormen.'
    }, [
      'De stengels zijn stevig, vertakt en vaak blauwgroen aangelopen.',
      'Bladeren en schutbladen zijn diep ingesneden en stekelig.',
      'De kleine bloemen staan in compacte, ronde hoofdjes.'
    ], ['field eryngo']),
    createPlant('kleefkruid', 'Kleefkruid', 'Galium aparine', {
      growthForm: 'Eenjarige, klimmende plant met slappe stengels; kan tot enkele meters lang worden.',
      height: 'Opgaand of klimmend meestal 30-150 cm; slappe stengels kunnen langer worden.',
      edibility: 'Jonge scheuten zijn traditioneel na verhitting gegeten; gebruik alleen planten die zeker zijn herkend en op een schone plek groeien.',
      medicinalUse: 'In de volksgeneeskunde als kruid gebruikt, onder meer als “reinigend” middel; zulke claims zijn niet goed bewezen. Niet zelfmediceren.',
      history: 'De haakvormige haren en vruchten maakten kleefkruid bekend als plant die aan kleding en vacht blijft hangen.',
      leaves: 'Smal-lancetvormige bladeren staan in kransen van meestal zes tot acht.',
      flower: 'Kleine witte bloemen staan in groepjes in de bladoksels; later ontstaan klittende vruchten.',
      habitat: 'Heggen, bosranden, tuinen en voedselrijke ruigten.',
      flowering: 'Mei-oktober.',
      distribution: 'Wijdverspreid in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Andere walstrosoorten; de kransen van smalle bladeren en de kleverige haartjes zijn kenmerkend.',
      ecosystemRole: 'Biedt dekking aan kleine dieren; de vruchten worden aan vacht en kleding verspreid.',
      fact: 'Haakvormige haartjes op stengels, bladeren en vruchten zorgen dat de plant blijft kleven.',
      story: 'Kleefkruid gebruikt omliggende planten als steun om omhoog te groeien.'
    }, [
      'De stengel en bladeren voelen kleverig door kleine haakvormige haartjes.',
      'De smalle bladeren staan in duidelijke kransen rond de stengel.',
      'De ronde vruchten blijven gemakkelijk aan kleding en vacht hangen.'
    ], ['cleavers', 'sticky willy']),
    createPlant('smalle-weegbree', 'Smalle weegbree', 'Plantago lanceolata', {
      growthForm: 'Overblijvende plant met een bladrozet; bloemstengels worden vaak 10-50 cm hoog.',
      height: 'Bladrozet laag bij de grond; bloemstengels meestal 10-50 cm.',
      edibility: 'Jonge bladeren zijn na verhitting eetbaar, maar kunnen taai zijn. Niet plukken langs vervuilde wegen of op bespoten terrein.',
      medicinalUse: 'Blad wordt traditioneel gebruikt in kruidenproducten voor verzachting van keel en mond; dit is geen vervanging voor medische zorg.',
      history: 'Smalle weegbree is al lang bekend als graslandplant en werd traditioneel ook als kruidenplant gebruikt.',
      leaves: 'Smalle, lancetvormige bladeren met vijf of meer opvallende, vrijwel parallelle nerven.',
      flower: 'Een compacte, eivormige aar staat boven op een lange, vrijwel bladloze stengel.',
      habitat: 'Graslanden, gazons, bermen en dijken.',
      flowering: 'April-oktober.',
      distribution: 'Wijdverspreid in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Grote weegbree heeft brede bladeren; smalle weegbree heeft lange, smalle bladeren en een kortere aar.',
      ecosystemRole: 'Bloemen worden door insecten bezocht; de plant is waardplant voor verschillende insectensoorten.',
      fact: 'Bij bloei steken de lange meeldraden als lichte draadjes buiten de aar.',
      story: 'Smalle weegbree groeit vaak tussen grassen en valt vooral op wanneer de bloemstengels omhoogkomen.'
    }, [
      'De bladeren zijn smal en groeien in een rozet met duidelijke parallelle nerven.',
      'De kleine bloemen staan in een korte, dichte aar.',
      'Lange meeldraden steken tijdens de bloei uit de aar.'
    ], ['ribwort plantain']),
    createPlant('japanse-duizendknoop', 'Japanse duizendknoop', 'Reynoutria japonica', {
      growthForm: 'Forse, overblijvende plant met holle, rechtopstaande stengels; kan 1-3 m hoog worden.',
      height: 'Meestal 1-3 m.',
      edibility: 'Jonge scheuten worden soms na verhitting gegeten, maar bevatten oxalaten en kunnen vervuild zijn. Oogst de invasieve plant niet uit bermen of natuurgebieden.',
      medicinalUse: 'Extracten worden onderzocht, maar gezondheidsclaims zijn geen bewezen behandeling. Gebruik wortels of supplementen niet op eigen initiatief.',
      history: 'Japanse duizendknoop werd in de 19e eeuw als sierplant naar Europa gebracht en verwilderde daarna op veel plekken.',
      leaves: 'Grote, breed-eironde bladeren met een vrijwel rechte of iets afgeknotte bladvoet.',
      flower: 'Kleine roomwitte bloemen staan in vertakte pluimen uit de bladoksels.',
      habitat: 'Wegbermen, spoorwegterreinen, rivieroevers en andere verstoorde plekken.',
      flowering: 'Augustus-oktober.',
      distribution: 'Exoot uit Oost-Azië; plaatselijk invasief en wijdverspreid in Nederland.',
      rarity: 'Plaatselijk algemeen; kan dichte haarden vormen.',
      lookalikes: 'Andere duizendknoopsoorten; let op de grote bladeren, zigzaggende stengel en brede groeivorm.',
      ecosystemRole: 'Dichte groeiplaatsen verdringen vaak andere planten en veranderen de lokale vegetatie.',
      fact: 'De soort verspreidt zich vooral via krachtige wortelstokken en kleine stukjes daarvan.',
      story: 'Japanse duizendknoop is aangeplant als sierplant en heeft zich daarna op veel plekken verwilderd.'
    }, [
      'De stevige stengels zijn hol en staan in duidelijke zigzags.',
      'De bladeren zijn groot en breed-eirond met een rechte bladvoet.',
      'In de nazomer verschijnen pluimen met kleine roomwitte bloemen.'
    ], ['Japanese knotweed', 'Fallopia japonica']),
    createPlant('vogelmuur', 'Vogelmuur', 'Stellaria media', {
      growthForm: 'Laagblijvende, eenjarige plant met liggende of opstijgende stengels.',
      height: 'Meestal 5-40 cm; stengels liggen vaak deels op de grond.',
      edibility: 'Jonge delen worden traditioneel rauw of gekookt gegeten; pluk alleen na zekere determinatie op een schone plek.',
      medicinalUse: 'Uitwendig gebruik komt voor in de volksgeneeskunde, maar werkzaamheid is niet goed aangetoond. Geen vervanging voor medische zorg.',
      history: 'Vogelmuur is lang als wintergroene wilde groente en als voer voor vogels en pluimvee gebruikt.',
      leaves: 'Tegenoverstaande, eironde bladeren; langs één zijde van de stengel loopt vaak een rij haren.',
      flower: 'Kleine witte bloemen hebben vijf diep ingesneden kroonbladen die op tien lijken.',
      habitat: 'Vochtige tuinen, akkers, plantsoenen en voedselrijke open grond.',
      flowering: 'Vrijwel het hele jaar, met de meeste bloei in het voorjaar en de zomer.',
      distribution: 'Wijdverspreid in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Andere muur- en hoornbloemsoorten; let op de enkelvoudige haarlijn langs de stengel.',
      ecosystemRole: 'Bloeit lang en levert voedsel aan kleine insecten; zaden worden door vogels gegeten.',
      fact: 'De stengel heeft vaak één duidelijke lengterij haren die bij ieder bladpaar van zijde wisselt.',
      story: 'Bij zachte winters kan vogelmuur vrijwel het hele jaar door bloeien.'
    }, [
      'De kleine witte bloemen lijken tien kroonbladen te hebben, maar bestaan uit vijf diep gespleten bladen.',
      'De bladeren staan tegenover elkaar en hebben een spitse top.',
      'Een smalle rij haren loopt vaak langs één zijde van de stengel.'
    ], ['common chickweed']),
    createPlant('gewone-hoornbloem', 'Gewone hoornbloem', 'Cerastium fontanum subsp. vulgare', {
      growthForm: 'Overblijvende, vaak behaarde plant met opstijgende stengels; meestal 10-40 cm hoog.',
      height: 'Meestal 10-40 cm.',
      edibility: 'Geen gebruik als voedsel aanbevolen; de soort wordt vooral als wilde plant herkend.',
      medicinalUse: 'Geen goed onderbouwde medicinale werking bekend; niet gebruiken als geneesmiddel.',
      history: 'De naam hoornbloem verwijst naar de langwerpige doosvrucht die na de bloei ontstaat.',
      leaves: 'Tegenoverstaande, eironde tot langwerpige bladeren, vaak zacht behaard.',
      flower: 'Witte bloemen staan in losse trosjes; de vijf kroonbladen zijn meestal tot ongeveer halverwege ingesneden.',
      habitat: 'Graslanden, bermen, gazons en open plekken op matig voedselrijke grond.',
      flowering: 'April-september.',
      distribution: 'Wijdverspreid in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Andere hoornbloemen en muursoorten; beharing en bloemvorm verschillen per soort.',
      ecosystemRole: 'Bloemen worden door kleine insecten bezocht; de plant groeit tussen grassen en kruiden.',
      fact: 'De bloem heeft vijf kroonbladen die diep gespleten zijn, waardoor ze soms als tien lijken.',
      story: 'Gewone hoornbloem komt voor in zowel kort gras als ruigere bermvegetatie.'
    }, [
      'Stengels en bladeren zijn vaak zacht behaard.',
      'De witte bloemen hebben vijf diep ingesneden kroonbladen.',
      'De plant groeit vaak in lage pollen tussen grassen.'
    ], ['common mouse-ear chickweed']),
    createPlant('gewone-spurrie', 'Gewone spurrie', 'Spergula arvensis', {
      growthForm: 'Eenjarige, slanke plant met vertakte stengels; meestal 10-50 cm hoog.',
      height: 'Meestal 10-50 cm.',
      edibility: 'Niet als menselijke voedselplant aanbevolen; de soort werd vooral als akkeronkruid en veevoer gezien.',
      medicinalUse: 'Geen goed onderbouwde medicinale werking bekend; niet gebruiken als geneesmiddel.',
      history: 'Gewone spurrie werd vroeger op schrale zandgrond ook als groenvoer en veevoer geteeld.',
      leaves: 'Smalle, naaldachtige bladeren staan in schijnkransen; kleine vliezige steunblaadjes zitten bij de bladvoet.',
      flower: 'Witte bloemen met vijf kroonbladen staan in losse, vertakte bloeiwijzen.',
      habitat: 'Akkers, zandige akkergrond en andere open, vaak zure bodems.',
      flowering: 'Juni-oktober.',
      distribution: 'Verspreid in Nederland, vooral op zandige akkers.',
      rarity: 'Plaatselijk algemeen; afgenomen waar akkers intensief worden beheerd.',
      lookalikes: 'Andere kleine anjerachtigen; de schijnkransen van naaldvormige bladeren helpen bij herkenning.',
      ecosystemRole: 'Pionierplant op open akkergrond; zaden vormen voedsel voor vogels.',
      fact: 'De bladeren lijken in kransen te staan, maar zijn feitelijk tegenoverstaand en dicht opeen geplaatst.',
      story: 'Gewone spurrie was vroeger een bekend akkeronkruid op schrale zandgronden.'
    }, [
      'De dunne, naaldvormige bladeren staan in opvallende schijnkransen.',
      'De vertakte plant draagt kleine witte bloemen.',
      'Ze groeit vooral op open, zandige akkergrond.'
    ], ['corn spurrey']),
    createPlant('blaassilene', 'Blaassilene', 'Silene vulgaris', {
      growthForm: 'Overblijvende, grijsgroene plant met opstijgende stengels; vaak 20-60 cm hoog.',
      height: 'Meestal 20-60 cm.',
      edibility: 'Jonge scheuten worden in delen van Zuid-Europa gekookt gegeten; eet geen wilde plant zonder zekere determinatie.',
      medicinalUse: 'Geen goed onderbouwde medicinale werking bekend; niet gebruiken als geneesmiddel.',
      history: 'Blaassilene wordt in sommige mediterrane keukens als bladgroente gebruikt; de opgeblazen kelk verklaart de Nederlandse naam.',
      leaves: 'Tegenoverstaande, smalle tot eironde bladeren met een gladde rand.',
      flower: 'Witte bloemen hebben diep ingesneden kroonbladen en een sterk opgeblazen kelk met netwerk van nerven.',
      habitat: 'Droge graslanden, dijken, bermen en duinen.',
      flowering: 'Mei-september.',
      distribution: 'Verspreid in Nederland, vooral in droge en kalkrijke gebieden.',
      rarity: 'Vrij algemeen op geschikte standplaatsen.',
      lookalikes: 'Andere silenes; de opgeblazen, netnervige kelk is het duidelijkste kenmerk.',
      ecosystemRole: 'De bloemen worden onder meer door nachtvlinders bezocht.',
      fact: 'De opgeblazen kelk blijft rond de vrucht zichtbaar en lijkt op een klein ballonnetje.',
      story: 'De opvallende kelk beschermt de vrucht en geeft de plant haar Nederlandse naam.'
    }, [
      'De bloem heeft witte, diep ingesneden kroonbladen.',
      'De kelk is sterk opgeblazen en heeft een fijn netwerk van nerven.',
      'De grijsgroene stengel draagt tegenoverstaande bladeren.'
    ], ['bladder campion']),
    createPlant('bosanemoon', 'Bosanemoon', 'Anemone nemorosa', {
      growthForm: 'Lage, overblijvende voorjaarsplant; meestal 10-25 cm hoog.',
      height: 'Meestal 10-25 cm.',
      edibility: 'Giftig; niet eten. Het sap kan huid en slijmvliezen irriteren.',
      medicinalUse: 'Historische volksgeneeskundige toepassingen zijn onveilig; de plant bevat irriterende stoffen en mag niet medicinaal worden gebruikt.',
      history: 'Bosanemoon is een bekende voorjaarsbloeier van loofbossen en werd in het verleden ook in tuinen aangeplant.',
      leaves: 'Drie handvormig ingesneden bladeren staan als een krans onder de bloem.',
      flower: 'Meestal één witte bloem per stengel; de buitenzijde kan roze of paars aangelopen zijn.',
      habitat: 'Loofbossen, houtwallen en beschaduwde graslanden op vochtige, humusrijke grond.',
      flowering: 'Maart-mei, voordat veel bomen volledig in blad staan.',
      distribution: 'Wijdverspreid in Nederland, vooral in oudere loofbossen.',
      rarity: 'Vrij algemeen op geschikte bosgrond.',
      lookalikes: 'Andere voorjaarsbloeiers; de ene bloem en de krans van drie ingesneden bladeren zijn kenmerkend.',
      ecosystemRole: 'Vroege nectar- en stuifmeelbron voor insecten; vormt plaatselijk tapijten in bos.',
      fact: 'De plant verspreidt zich vooral via ondergrondse wortelstokken.',
      story: 'Bosanemonen bloeien vroeg en verdwijnen bovengronds vaak weer wanneer het bladerdak sluit.'
    }, [
      'Een enkele witte bloem staat boven een krans van drie ingesneden bladeren.',
      'De bloem kan aan de onderzijde roze of paars gekleurd zijn.',
      'De plant groeit vaak in groepen op bosgrond.'
    ], ['wood anemone']),
    createPlant('witte-waterlelie', 'Witte waterlelie', 'Nymphaea alba', {
      growthForm: 'Overblijvende waterplant met lange bladstelen en bloemen die op het water drijven.',
      height: 'Bladeren drijven op het water; bloemstelen steken meestal enkele centimeters boven het water uit.',
      edibility: 'Niet aanbevolen als voedsel; delen kunnen zonder juiste kennis en bereiding onveilig zijn. Oogst geen waterplanten uit natuurwater.',
      medicinalUse: 'Historische kruidenbronnen noemen toepassingen, maar veilige werkzaamheid is niet vastgesteld. Niet zelfmediceren.',
      history: 'Witte waterlelie wordt al lang als sierplant in vijvers gehouden en is in verschillende culturen een symbool van zuiverheid.',
      leaves: 'Grote, ronde drijvende bladeren met een diepe insnijding tot aan de bladsteel.',
      flower: 'Grote witte bloemen drijven op het water; in het midden staan gele meeldraden.',
      habitat: 'Stilstaand of langzaam stromend, meestal voedselrijk zoet water.',
      flowering: 'Juni-september.',
      distribution: 'Wijdverspreid in Nederland in geschikte plassen, sloten en vijvers.',
      rarity: 'Vrij algemeen, vaak aangeplant in vijvers.',
      lookalikes: 'Gele plomp heeft gele bloemen en anders gevormde bladeren; kleine waterlelies hebben kleinere bloemen.',
      ecosystemRole: 'Drijvende bladeren geven schaduw en schuilgelegenheid aan waterdieren.',
      fact: 'De bladeren en bloemen zijn via lange stelen verbonden met een wortelstok in de waterbodem.',
      story: 'De grote drijvende bladeren vormen vaak een gesloten dek op beschutte wateren.'
    }, [
      'Ronde drijvende bladeren hebben een diepe, V-vormige insnijding.',
      'De grote bloemen zijn wit met een geel hart.',
      'Lange blad- en bloemstelen groeien vanuit een wortelstok in de bodem.'
    ], ['white water lily']),
    createPlant('grote-waterranonkel', 'Grote waterranonkel', 'Ranunculus peltatus', {
      growthForm: 'Overblijvende waterplant met ondergedoken en drijvende bladeren; stengels kunnen lang worden.',
      height: 'Stengels kunnen tientallen centimeters tot ruim 1 m lang worden, afhankelijk van de waterdiepte.',
      edibility: 'Niet eetbaar; rauwe waterranonkels kunnen irriterende stoffen bevatten.',
      medicinalUse: 'Niet medicinaal gebruiken. Sommige ranonkels veroorzaken bij aanraking of inname irritatie.',
      history: 'De naam waterranonkel verwijst naar ranonkels die in het water groeien; blad- en bloemvormen variëren met de groeiplaats.',
      leaves: 'Onderwaterbladeren zijn fijn verdeeld in draadvormige slippen; drijvende bladeren zijn breder en gelobd.',
      flower: 'Witte bloemen staan boven het water en hebben een geel hart.',
      habitat: 'Sloten, plassen en langzaam stromend, meestal helder zoet water.',
      flowering: 'Mei-augustus.',
      distribution: 'Verspreid in Nederland in stilstaande en langzaam stromende wateren.',
      rarity: 'Lokaal algemeen waar helder water en geschikte oevers aanwezig zijn.',
      lookalikes: 'Andere waterranonkels; onderwaterbladeren en bloemvorm kunnen overlappen, dus controleer meerdere kenmerken.',
      ecosystemRole: 'Onderwaterdelen bieden schuilplaatsen aan kleine waterdieren; bloemen trekken insecten aan.',
      fact: 'Dezelfde plant kan zowel fijn verdeelde onderwaterbladeren als bredere drijfbladeren vormen.',
      story: 'De grote waterranonkel groeit in water en steekt tijdens de bloei witte bloemen boven het oppervlak uit.'
    }, [
      'De onderwaterbladeren zijn fijn verdeeld in smalle draadvormige slippen.',
      'De witte bloemen hebben gele meeldraden in het midden.',
      'De plant groeit in sloten en plassen en kan drijfbladeren vormen.'
    ], ['pond water-crowfoot'])
  ]
};
