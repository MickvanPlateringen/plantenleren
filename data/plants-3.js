import { createPlant } from './plants.js';

export const plantSet3 = {
  id: 'planten-3',
  name: 'Planten 3',
  species: [
    createPlant('gele-plomp', 'Gele plomp', 'Nuphar lutea', {
      family: 'Waterleliefamilie (Nymphaeaceae)',
      growthForm: 'Overblijvende waterplant met een wortelstok in de waterbodem.',
      height: 'Bladeren drijven op het water; bloemstelen steken meestal enkele centimeters boven het water uit.',
      leaves: 'Grote, drijvende, eironde bladeren met een diepe insnijding bij de bladsteel.',
      flower: 'Gele, komvormige bloemen met veel kleine kroonachtige kelkbladen.',
      habitat: 'Plassen, meren en langzaam stromende, voedselrijke zoete wateren.',
      flowering: 'Mei-augustus.',
      distribution: 'Wijdverspreid in Nederland in geschikte wateren.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Witte waterlelie heeft grote witte bloemen; gele plomp heeft gele bloemen en dikkere, bijna bolvormige bloemknoppen.',
      ecosystemRole: 'De drijvende bladeren bieden schaduw en schuilplaatsen aan waterdieren.',
      fact: 'De grote bladeren zijn via lange stelen verbonden met een wortelstok in de bodem.',
      story: 'Gele plomp vormt vaak opvallende velden met drijvende bladeren in sloten en plassen.',
      history: 'De soort is al lang bekend als inheemse waterplant en wordt ook in vijvers aangeplant.',
      edibility: 'Niet als voedsel aanbevolen; oogst geen waterplanten uit natuurwater.',
      medicinalUse: 'Geen veilige medicinale toepassing voor zelfgebruik bekend.'
    }, [
      'Gele, komvormige bloemen steken boven het water uit.',
      'Grote drijvende bladeren hebben een diepe insnijding.',
      'De plant groeit vanuit een wortelstok op de waterbodem.'
    ], ['yellow water-lily']),

    createPlant('gewone-dotterbloem', 'Gewone dotterbloem', 'Caltha palustris', {
      family: 'Ranunculaceae',
      growthForm: 'Overblijvende, meest rechtopstaande moerasplant.',
      height: '20-60 cm.',
      leaves: 'Grote, glanzende, hart- of niervormige bladeren met gekartelde rand.',
      flower: 'Heldergele, beker- of stervormige bloemen; echte kroonbladen ontbreken.',
      habitat: 'Bronnen, sloten, natte weilanden en oevers.',
      flowering: 'Maart-mei.',
      distribution: 'Plaatselijk algemeen in natte gebieden.',
      rarity: 'Lokaal vrij algemeen.',
      lookalikes: 'Te verwarren met boterbloemen, maar heeft glanzende, hartvormige bladeren.',
      ecosystemRole: 'Vroege nectarbron voor vliegen, kevers en bijen.',
      fact: 'Alle plantdelen kunnen giftige lactonen bevatten.',
      story: 'De knoppen openen zich vroeg in natte weiden.',
      history: 'De vroege bloei maakte dotterbloemen tot een bekend teken van het voorjaar.',
      edibility: 'Giftig en niet geschikt voor voedsel; koken vermindert de toxinen niet betrouwbaar.',
      medicinalUse: 'Niet als zelfmedicatie gebruiken.'
    }, [
      'Heldergele bloemen verschijnen al in het voorjaar.',
      'De bladeren zijn glanzend en hart- tot niervormig.',
      'De plant groeit veelal in natte bodems.'
    ], ['marsh marigold']),

    createPlant('poelruit', 'Poelruit', 'Thalictrum flavum', {
      family: 'Ranunculaceae',
      growthForm: 'Overblijvende, rechtopstaande moerasplant met fijn vertakte bladeren.',
      height: 'Meestal 60-150 cm.',
      leaves: 'Bladeren zijn twee- tot drievoudig geveerd met kleine, ronde tot ovale deelblaadjes.',
      flower: 'Veel kleine, lichtgele bloemen staan in een losse, vertakte pluim.',
      habitat: 'Natte hooilanden, moerassen, rietranden en oevers.',
      flowering: 'Juni-augustus.',
      distribution: 'Verspreid in Nederland op natte, voedselrijke standplaatsen.',
      rarity: 'Plaatselijk algemeen, maar afhankelijk van geschikt nat grasland.',
      lookalikes: 'Andere ruitsoorten; de gele bloemen en vochtige groeiplaats helpen bij herkenning.',
      ecosystemRole: 'Bloemen trekken insecten aan en de hoge plant geeft structuur aan moerasvegetatie.',
      fact: 'De bloem heeft geen opvallende kroonbladen; de vele gele meeldraden geven de pluim kleur.',
      story: 'De fijne bladeren en pluimvormige bloeiwijze geven poelruit een luchtig uiterlijk.',
      history: 'De naam verwijst naar de natte groeiplaatsen en de op wijnruit lijkende bladeren.',
      edibility: 'Niet als voedsel aanbevolen; gebruik geen wilde moerasplant zonder deskundige determinatie.',
      medicinalUse: 'Geen veilige medicinale toepassing voor zelfgebruik bekend.'
    }, [
      'Luchtige pluimen met kleine lichtgele bloemen.',
      'Fijn geveerde bladeren met kleine deelblaadjes.',
      'Hoge plant van natte graslanden en moerasranden.'
    ], ['yellow meadow-rue']),

    createPlant('kruipende-boterbloem', 'Kruipende boterbloem', 'Ranunculus repens', {
      family: 'Ranunculaceae',
      growthForm: 'Overblijvend kruid met uitloperachtige stengels.',
      height: '10-50 cm.',
      leaves: 'Driedelige, vaak donker gevlekte bladeren met ingesneden deelblaadjes.',
      flower: 'Felgele, glanzende boterbloembloemen.',
      habitat: 'Vochtig grasland, weilanden, bermen, tuinen en oevers.',
      flowering: 'April-september.',
      distribution: 'Wijdverspreid en algemeen in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Andere gele boterbloemen; kruipende uitlopers zijn kenmerkend.',
      ecosystemRole: 'Biedt nectar en stuifmeel aan verschillende insecten.',
      fact: 'Uitlopers maken korte, nieuwe rozetten op de bodem.',
      story: 'De kruipende stengels helpen de soort zich tussen gras en langs paden te verspreiden.',
      history: 'De soort werd in oude graslanden vaak als hardnekkig weideonkruid beschouwd.',
      edibility: 'Giftig rauw door protoanemonine; niet eten.',
      medicinalUse: 'Niet als thuisgeneesmiddel gebruiken.'
    }, [
      'Uiteenlopende uitlopers wortelen op de grond.',
      'Blad heeft vaak drie donkergemarmerde delen.',
      'Glanzende gele vijfbladige bloemen.'
    ], ['creeping buttercup']),

    createPlant('blaartrekkende-boterbloem', 'Blaartrekkende boterbloem', 'Ranunculus sceleratus', {
      family: 'Ranunculaceae',
      growthForm: 'Eenjarige, rechtopstaande moerasplant met een holle, vaak vertakte stengel.',
      height: 'Meestal 20-60 cm.',
      leaves: 'Onderste bladeren zijn gelobd; de bovenste bladeren zijn smaller en dieper ingesneden.',
      flower: 'Kleine, bleekgele bloemen met korte kroonbladen; de vruchthoofdjes zijn langwerpig.',
      habitat: 'Natte modder, droogvallende oevers, poelen en slootkanten.',
      flowering: 'Mei-september.',
      distribution: 'Verspreid op natte, voedselrijke plekken in Nederland.',
      rarity: 'Vrij algemeen waar natte kale grond aanwezig is.',
      lookalikes: 'Andere boterbloemen; de kleine bleke bloemen en langwerpige vruchthoofdjes zijn kenmerkend.',
      ecosystemRole: 'Pionier op natte kale grond en voedselbron voor kleine insecten.',
      fact: 'De plant kan bij aanraking huidirritatie en blaren veroorzaken.',
      story: 'De soort verschijnt vaak op modderige plekken die tijdelijk droogvallen.',
      history: 'De Nederlandse naam herinnert aan het blaarvormende sap van de plant.',
      edibility: 'Giftig en sterk irriterend; niet eten of op de huid wrijven.',
      medicinalUse: 'Niet medicinaal gebruiken; het sap kan blaren veroorzaken.'
    }, [
      'Kleine, bleekgele bloemen en langwerpige vruchthoofdjes.',
      'De bovenste bladeren zijn smal en diep ingesneden.',
      'Groeit op natte modder en droogvallende oevers.'
    ], ['celery-leaved buttercup']),

    createPlant('egelboterbloem', 'Egelboterbloem', 'Ranunculus flammula', {
      family: 'Ranunculaceae',
      growthForm: 'Overblijvende, laagblijvende plant met opstijgende of liggende stengels.',
      height: 'Meestal 10-50 cm.',
      leaves: 'Bladeren zijn smal en lancetvormig; bovenste bladeren zijn vaak vrijwel ongedeeld.',
      flower: 'Kleine gele bloemen met vijf glanzende kroonbladen.',
      habitat: 'Natte graslanden, greppels, vennen en oevers.',
      flowering: 'Mei-september.',
      distribution: 'Verspreid in Nederland op natte, schrale standplaatsen.',
      rarity: 'Plaatselijk algemeen in vochtige gebieden.',
      lookalikes: 'Andere boterbloemen; de smalle bladeren en natte groeiplaats helpen bij herkenning.',
      ecosystemRole: 'Bloemen leveren stuifmeel en nectar aan kleine insecten.',
      fact: 'De stengels kunnen bij knopen wortelen wanneer ze over natte grond groeien.',
      story: 'Egelboterbloem groeit vaak laag tussen andere planten langs natte oevers.',
      history: 'De plant werd in flora’s onderscheiden als een kleine boterbloem van natte plekken.',
      edibility: 'Niet als voedsel gebruiken; rauwe boterbloemen kunnen irriterende stoffen bevatten.',
      medicinalUse: 'Niet medicinaal gebruiken; het plantensap kan irriteren.'
    }, [
      'Smalle, lancetvormige bladeren.',
      'Kleine gele bloemen met glanzende kroonbladen.',
      'Lage plant van natte oevers en graslanden.'
    ], ['lesser spearwort']),

    createPlant('gewoon-speenkruid', 'Gewoon speenkruid', 'Ficaria verna', {
      family: 'Ranunculaceae',
      growthForm: 'Vroeg bloeiende overblijvende bollenplant.',
      height: '5-20 cm.',
      leaves: 'Glanzend, hart- tot niervormig, vaak donker gevlekt.',
      flower: 'Gele, stervormige bloem met meestal acht of meer smalle kroonbladen.',
      habitat: 'Vochtige loofbossen, wegbermen, struwelen en tuinen.',
      flowering: 'Maart-april.',
      distribution: 'Algemeen in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Gele dotterbloem; speenkruid is kleiner en heeft een bollenrozet.',
      ecosystemRole: 'Vroege nectarbron voor insecten.',
      fact: 'Speenkruid vormt ondergrondse knobbels en knolletjes.',
      story: 'Het vormt een gouden deken voordat het zomerloof verdwijnt.',
      history: 'De knolletjes gaven speenkruid zijn naam en werden vroeger met speenvormige knobbels vergeleken.',
      edibility: 'Historisch jonge bladeren gekookt gegeten, maar rauw giftig en huid- en darmirriterend; niet veilig zelf verzamelen.',
      medicinalUse: 'Traditioneel bij aambeien gebruikt; niet aangetoond veilig en niet aanbevelen.'
    }, [
      'Glanzende hartvormige bladeren.',
      'Stervormige gele lentebloem.',
      'Snel na het voorjaar weer verdwenen.'
    ], ['lesser celandine']),

    createPlant('rankende-helmbloem', 'Rankende helmbloem', 'Ceratocapnos claviculata', {
      family: 'Papaveraceae',
      growthForm: 'Eenjarige, zwakke klimplant met rankende bladtoppen.',
      height: '30-150 cm lang.',
      leaves: 'Zacht ingesneden, dubbel gevinde bladeren met rankende bladtoppen.',
      flower: 'Witte tot geelwitte buisvormige bloemen in kleine trosjes.',
      habitat: 'Bosranden, heiden, hagen, jonge aanplant en voedselarme bosbodem.',
      flowering: 'Mei-september.',
      distribution: 'Vooral westelijk en midden in Nederland, plaatselijk algemeen.',
      rarity: 'Niet overal algemeen.',
      lookalikes: 'Klimwikke en andere rankende kruiden; rankende helmbloem heeft helmachtig witte bloemen.',
      ecosystemRole: 'Bijdrage aan bloembezoek in bossen en pioniervegetatie.',
      fact: 'De bladtoppen werken als kleine rankjes om steunpunten te grijpen.',
      story: 'De plant blijft langs takken en braamranken omhoog groeien.',
      history: 'De soort is in Nederland vooral bekend geworden uit bosranden en jonge aanplant.',
      edibility: 'Niet geschikt als eetbare plant; de verwantschap met Papaveraceae rechtvaardigt voorzichtigheid.',
      medicinalUse: 'Geen veilig medisch gebruik bekend.'
    }, [
      'Zachte, fijn ingesneden bladeren.',
      'De bladtoppen vormen rankjes.',
      'Kleine witgele helmvormige bloemen.'
    ], ['climbing fumitory']),

    createPlant('stinkende-gouwe', 'Stinkende gouwe', 'Chelidonium majus', {
      family: 'Papaveraceae',
      growthForm: 'Overblijvend, vaak grijsgroen kruid met rechtopstaande holle stengels.',
      height: '30-100 cm.',
      leaves: 'Donker grijsgroen, dubbel tot enkel gelobd en met grof getande randen.',
      flower: 'Vier gele kroonbladen rond een gele meeldraadgroep.',
      habitat: 'Muren, puin, hagen, heggen en schaduwrijke, stikstofrijke plekken.',
      flowering: 'April-november.',
      distribution: 'Algemeen in stedelijk en cultuurlandschap.',
      rarity: 'Algemeen.',
      lookalikes: 'Klein streepzaad heeft samengevallen gele bloemkopjes en geen oranje melksap.',
      ecosystemRole: 'Stuifmeelbron voor bijen en vliegen.',
      fact: 'Gebroken delen geven geel-oranje melksap af.',
      story: 'De plant groeit vaak uit oude muren en ruigte.',
      history: 'Oranje melksap werd vroeger op wratten aangebracht, ondanks de giftigheid van de plant.',
      edibility: 'Giftig en niet eetbaar; melksap kan huid en ogen irriteren.',
      medicinalUse: 'Traditioneel bij wratten gebruikt, maar giftig en niet veilig; huid- en oogcontact vermijden.'
    }, [
      'Oranjegeel melksap bij breuk.',
      'Gelobde grijsgroene bladeren.',
      'Kleine gele vierbladige bloemen.'
    ], ['greater celandine']),

    createPlant('gewone-raket', 'Gewone raket', 'Sisymbrium officinale', {
      family: 'Brassicaceae',
      growthForm: 'Een- tot tweejarige rechtopstaande plant.',
      height: '30-100 cm.',
      leaves: 'Wortelbladeren diep veerdelend; stengelbladeren kleiner en pijlvormig.',
      flower: 'Kleine gele kruisvormige bloemen bovenlangs een lange bloemtros.',
      habitat: 'Bermen, wegen, akkers, puin en stoepvoegen.',
      flowering: 'Mei-september.',
      distribution: 'Wijdverspreid in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Andere gele kruisbloemen; beharing en stijve opstaande hauwen zijn kenmerkend.',
      ecosystemRole: 'Bloembijdrage voor kleine insecten en peulvruchtzaden voor vogels.',
      fact: 'De smalle hauwen liggen kort tegen de stengel.',
      story: 'De plant houdt vaak haar droge zilhouetten lang na de bloei.',
      history: 'Gewone raket werd traditioneel als kruid genoemd en kwam veel voor langs wegen.',
      edibility: 'De soort kan in geringe mate als een kruid in folklore voorkomen, maar vaste determinatie is nodig; eet niet zonder deskundig advies.',
      medicinalUse: 'Historisch als hoestkruid gebruikt, maar bewijs en veiligheid zijn beperkt.'
    }, [
      'Stijve rechtopgaande vertakking.',
      'Kleine gele kruisbloemen.',
      'Korte, smalle hauwen drukken tegen de stengel.'
    ], ['hedge mustard']),

    createPlant('gewone-barbarakruid', 'Gewoon barbarakruid', 'Barbarea vulgaris', {
      family: 'Brassicaceae',
      growthForm: 'Overblijvende tot tweejarige rechtopstaande rozetplant.',
      height: '30-100 cm.',
      leaves: 'Glanzend donkergroen, onderste bladeren veervormig met groot eindblad.',
      flower: 'Geelgouden kruisvormige bloemen in dichte trossen.',
      habitat: 'Vochtige akkers, wegbermen, oevers en weilanden.',
      flowering: 'April-juni.',
      distribution: 'Algemeen in Nederland op voedselrijke vochtige grond.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Herik en koolzaad; deze soort heeft glanzend basale blad met groot eindblad.',
      ecosystemRole: 'Neutrale nectarbron voor vroege bestuivende insecten.',
      fact: 'De bladeren hebben een scherpe mosterdachtige smaak.',
      story: 'De rozet kan al laat in het vorige jaar verschijnen.',
      history: 'Barbarakruid werd vroeger als wintergroene groenteplant geteeld en verzameld.',
      edibility: 'Jonge bladeren en bloemtrossen worden soms als kruisbloemig groen gebruikt; oogst uitsluitend na zekere determinatie.',
      medicinalUse: 'Traditioneel gebruikt als tonicum; geen goed onderbouwd medicijn.'
    }, [
      'Glanzende donkergroene rozetbladeren.',
      'Donkergele kruisbloemen.',
      'Groot eindblad aan de veervormige wortelbladen.'
    ], ['winter cress']),

    createPlant('koolzaad', 'Koolzaad', 'Brassica napus', {
      family: 'Brassicaceae',
      growthForm: 'Een- of tweejarige rechtopstaande cultuurplant.',
      height: '50-150 cm.',
      leaves: 'Onderste bladeren gelobd en grijsgroen; bovenste stengelomvattend.',
      flower: 'Felgele vierbladige bloemen in lange trossen.',
      habitat: 'Akkerland, braakliggend land en bermen nabij teelt.',
      flowering: 'April-mei.',
      distribution: 'Uitgebreid geteeld en verwilderd in Nederland.',
      rarity: 'Plaatselijk algemeen.',
      lookalikes: 'Herik en barbarakruid; koolzaad is hoger en heeft stengelomvattende bovenbladeren.',
      ecosystemRole: 'Belangrijke nectar- en stuifmeelbron voor bestuivers.',
      fact: 'Het wordt geteeld voor olie en veevoer.',
      story: 'Vanuit akkers vormt koolzaad in mei vaak uitgestrekte gele velden.',
      history: 'Koolzaadteelt voor olie en veevoer heeft het Nederlandse akkerlandschap sterk gevormd.',
      edibility: 'Bladeren, zaden en bloemen worden als landbouw- en voedergewas gebruikt; eigendom en spuitmiddelen controleren.',
      medicinalUse: 'Geen specifieke medicinale zelftoepassing; koolzaadolie is een voedingsvet, geen medicijn.'
    }, [
      'Stengelomvattende bovenbladeren.',
      'Felgele kruisbloemen.',
      'Twee tot anderhalve meter hoge akkerplant.'
    ], ['rapeseed']),

    createPlant('herik', 'Herik', 'Sinapis arvensis', {
      family: 'Brassicaceae',
      growthForm: 'Eenjarige rechtopstaande akkerplant.',
      height: '30-100 cm.',
      leaves: 'Onderste bladeren ruw gezaagd en gelobd; bovenste smaller.',
      flower: 'Geel, vierbladig en kruisvormig in trossen.',
      habitat: 'Akkerland, braak, bermen en puin.',
      flowering: 'Mei-augustus.',
      distribution: 'Wijdverspreid op cultuurbodems.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Koolzaad en barbarakruid; herik heeft ruwe, niet stengelomvattende bladeren.',
      ecosystemRole: 'Bijdrage aan nectar voor bijen en zaden voor vogels.',
      fact: 'De lange behaarde hauwen staan op lange stelen van de stengel af.',
      story: 'Herik kan als akkeronkruid snel grote plekken bereiken.',
      history: 'Herik is al eeuwenlang een bekend onkruid van graanakkers.',
      edibility: 'Jonge bladeren kunnen scherpe mosterdsmaak hebben; verwissel niet met andere kruisbloemen en vermijd bespoten akkers.',
      medicinalUse: 'Traditioneel mosterd als hittebron, maar niet als veilige interne remedie gebruiken.'
    }, [
      'Ruwe, gezaagde onderste bladeren.',
      'Felgele vierbladige bloemen.',
      'Lange afstaande hauwen.'
    ], ['wild mustard']),

    createPlant('muurpeper', 'Muurpeper', 'Sedum acre', {
      family: 'Crassulaceae',
      growthForm: 'Laagblijvende, meestal halfwintergroene vetplant.',
      height: '5-15 cm.',
      leaves: 'Kleine, vlezig-dikke, eivormige groene bladeren.',
      flower: 'Stervormige, felgele bloemen in dichte clusters.',
      habitat: 'Droge muren, duinen, zandige hellingen en stenige plekken.',
      flowering: 'Mei-juli.',
      distribution: 'Plaatselijk algemeen op droge, open grond.',
      rarity: 'Niet overal algemeen.',
      lookalikes: 'Sierteeltvetkruid; muurpeper heeft scherpe, peperige bladeren en kleine gele bloemen.',
      ecosystemRole: 'Bedekt kale grond en biedt nectar voor kleine insecten.',
      fact: 'Het latexachtige sap geeft een scherp, brandend gevoel.',
      story: 'De soort groeit als heldergroene mat over oude baksteen.',
      history: 'Muurpeper werd vaak op daken en muren gezien en soms als vetplant in tuinen gehouden.',
      edibility: 'Niet als voedsel gebruiken; giftige irriterende stoffen kunnen braken en darmklachten veroorzaken.',
      medicinalUse: 'Historisch als huidmiddel gebruikt, maar huidirriterend en niet veilig.'
    }, [
      'Kleine vlezige bladeren.',
      'Stervormige heldergele bloemen.',
      'Dichte lage matten op steen en droog zand.'
    ], ['goldmoss stonecrop']),

    createPlant('geel-nagelkruid', 'Geel nagelkruid', 'Geum urbanum', {
      family: 'Rosaceae',
      growthForm: 'Overblijvend, rechtopstaand kruid.',
      height: '30-70 cm.',
      leaves: 'Grote eindblaadjes en diep veerdelige zijblaadjes.',
      flower: 'Kleine gele vijfbladige bloemen; daarna hakige vruchtknoppen.',
      habitat: 'Bossen, hagen, tuinruigte en voedselrijke schaduw.',
      flowering: 'Mei-september.',
      distribution: 'Algemeen in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Boterbloemen en tormentil; nagelkruid heeft trosbladige wortelbladen en hakige vruchten.',
      ecosystemRole: 'Ondersteunt kleine bestuivers en zaadverspreiding via dieren en kleding.',
      fact: 'Het wortelstokje ruikt bij kneuzing soms naar kruidnagel.',
      story: 'De roze-bruine gedraaide vruchtnaalden blijven hangen aan pels en jassen.',
      history: 'De kruidnagelgeur van de wortel werd vroeger gebruikt om gerechten te kruiden.',
      edibility: 'Wortel en kruiden zijn traditioneel gekruid gebruikt, maar herkenning en mate zijn belangrijk; niet als dagelijkse voeding beoordelen.',
      medicinalUse: 'Historisch bij maagklachten gebruikt; matig wetenschappelijk bewijs en niet als zelfmedicatie.'
    }, [
      'Gele vijfbladige bloemen.',
      'Hakige vruchten haken aan dieren en kleding.',
      'Grof gelobde, samengestelde bladeren.'
    ], ['wood avens']),

    createPlant('zilverschoon', 'Zilverschoon', 'Potentilla anserina', {
      family: 'Rosaceae',
      growthForm: 'Krullende kruipplant met lange uitlopers.',
      height: '5-20 cm; uitlopers langer.',
      leaves: 'Samengesteld geveerd met zilvergrijs vilt aan de onderzijde.',
      flower: 'Eenzelfde gele vijfbladige bloemen op lange steeltjes.',
      habitat: 'Vochtige wegen, weilanden, akkers, zandige oevers.',
      flowering: 'Mei-augustus.',
      distribution: 'Algemeen op vochtige, verstoorde grond.',
      rarity: 'Algemeen.',
      lookalikes: 'Tormentil heeft groene bladeren en rechtopstaande stengels.',
      ecosystemRole: 'Bedekt vochtige kale grond en ondersteunt bestuivers.',
      fact: 'De zilveren vlek is bijzonder goed zichtbaar in tegenlicht.',
      story: 'De plant kan met rode uitlopers over modderige paadjes kruipen.',
      history: 'Zilverschoonwortels werden vroeger als voedsel en in volksremedies gebruikt.',
      edibility: 'Traditioneel bladeren of wortels gebruikt, maar er is geen veilige foragingcheck in het veld zonder deskundige herkenning.',
      medicinalUse: 'Historisch bij aambeien en darmproblemen gebruikt; onvoldoende bewijs voor zelfgebruik.'
    }, [
      'Zilvergrijze, geveerde bladeren.',
      'Gele bloemen op lange steeltjes.',
      'Kruipt met wortelende uitlopers.'
    ], ['silverweed']),

    createPlant('tormentil', 'Tormentil', 'Potentilla erecta', {
      family: 'Rosaceae',
      growthForm: 'Kleine overblijvende plant met kruipende opgaande stengels.',
      height: '10-30 cm.',
      leaves: 'Meestal drie-delig; steunbladen lijken soms ook gelobd.',
      flower: 'Kleine gele bloemen met meestal vier kroonbladen.',
      habitat: 'Heide, schrale graslanden, veen en open bossen.',
      flowering: 'Mei-september.',
      distribution: 'Vrij algemeen op voedselarme, zure grond.',
      rarity: 'Niet overal algemeen.',
      lookalikes: 'Boterbloem; tormentil heeft typisch vier kroonbladen.',
      ecosystemRole: 'Nectarbron voor kleine insecten op schrale grond.',
      fact: 'De wortel bevat veel looistoffen.',
      story: 'Op heidevelden vormt de soort kleine gele stippen.',
      history: 'De looistofrijke wortel werd traditioneel gebruikt bij looien en als samentrekkend middel.',
      edibility: 'Niet als eetbare plant aanbevelen; wortels zijn traditioneel verwerkt, maar toxische belasting is niet relevant bij normale dosering.',
      medicinalUse: 'Traditioneel als looimiddel gebruikt; geen veilig zelfmedicijn.'
    }, [
      'Meestal vier gele kroonbladen.',
      'Blad heeft vaak drie deelbladen.',
      'Trosjes op dunne, opgaande stengels.'
    ], ['tormentil']),

    createPlant('brem', 'Brem', 'Cytisus scoparius', {
      family: 'Fabaceae',
      growthForm: 'Meerjarige, opgaande heester met groene takken.',
      height: '0,5-2 m.',
      leaves: 'Drie deelblaadjes of een enkel blaadje, snel afvallend.',
      flower: 'Grote gele vlinderbloemen, vaak met donkerder kiel.',
      habitat: 'Droge heide, duinen, bossen en wegbermen.',
      flowering: 'Mei-juni.',
      distribution: 'Algemeen in zandige streken.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Gaspeldoorn en andere gele heesters; brem heeft groene hoekige takken.',
      ecosystemRole: 'Stickstofvia en nectarbron voor bijen.',
      fact: 'De rijpe peulen kunnen met een knal openspringen.',
      story: 'De gele bloei kleurt heidegebieden fel in mei.',
      history: 'Bremtakken werden vroeger tot bezems gebonden; de naam leeft voort in het woord bezem.',
      edibility: 'Zaden en andere delen zijn giftig; niet eten.',
      medicinalUse: 'Bevat stoffen die het hart kunnen beïnvloeden; niet gebruiken als medicijn.'
    }, [
      'Groene gegroeide takken.',
      'Gele vlinderbloemen.',
      'Droog heide- en duinlandschap.'
    ], ['common broom']),

    createPlant('veld-lathyrus', 'Veldlathyrus', 'Lathyrus pratensis', {
      family: 'Fabaceae',
      growthForm: 'Overblijvende rankende of liggende planten.',
      height: '30-120 cm.',
      leaves: 'Eén paar langwerpige blaadjes met een gevorkte rank.',
      flower: 'Gele vlinderbloemen in duidelijk afstandige trossen.',
      habitat: 'Bermgras, oevers, vochtige heiden en wegbermen.',
      flowering: 'Mei-augustus.',
      distribution: 'Vrij algemeen in Nederland.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Honingklaver en hopklaver; bladpaar en rank onderscheiden.',
      ecosystemRole: 'Nectarbron en stikstoffixerende peulvrucht.',
      fact: 'De soort bindt via wortelknolletjes stikstof.',
      story: 'Bij ruw gras kan de plant via rankjes aan steun hangen.',
      history: 'Veldlathyrus werd in hooilanden herkend als een waardevolle vlinderbloemige voederplant.',
      edibility: 'Zaden zijn niet als voeding aan te bevelen; veel peulvruchten kunnen rookerig of giftig zijn.',
      medicinalUse: 'Geen goede medische toepassingen bekend.'
    }, [
      'Eén paar langwerpige blaadjes.',
      'Gevorkte rank aan het blad.',
      'Trossen gele vlinderbloemen.'
    ], ['meadow vetchling']),

    createPlant('citroengele-honingklaver', 'Citroengele honingklaver', 'Melilotus officinalis', {
      family: 'Fabaceae',
      growthForm: 'Tweejarige tot kortlevende rechtopstaande kruidplant.',
      height: '50-150 cm.',
      leaves: 'Drie kleine, langwerpige getande blaadjes.',
      flower: 'Kleine gele vlinderbloemen in lange slanke trossen.',
      habitat: 'Berm, akker, puin, spoorbedding en kalkrijke droge grond.',
      flowering: 'Juni-september.',
      distribution: 'Plaatselijk algemeen in Nederland.',
      rarity: 'Niet overal algemeen.',
      lookalikes: 'Witte honingklaver en hopklaver; citroengele bloemen onderscheiden.',
      ecosystemRole: 'Biedt nectar aan bijen en bestuivers.',
      fact: 'Gedroogde delen ruiken vaak naar vers hooi.',
      story: 'De lange bloeitrossen dragen in bermen veel kleine gele bloemen.',
      history: 'Honingklaver werd vroeger geteeld als groenbemester en bijenplant.',
      edibility: 'Uit hout of slecht gedroogd materiaal kan giftige cumarine ontstaan; niet als voedsel of thee gebruiken.',
      medicinalUse: 'Traditioneel bij zwellingen; kan bloedstolling beïnvloeden en is niet voor zelfgebruik.'
    }, [
      'Lange slanke trosjes gele bloemen.',
      'Drie korte tandige deelblaadjes.',
      'Hoge rechtopgaande stengel.'
    ], ['yellow sweet clover']),

    createPlant('hopklaver', 'Hopklaver', 'Medicago lupulina', {
      family: 'Fabaceae',
      growthForm: 'Een- tot tweejarige liggende of opgaande kruidplant.',
      height: '10-50 cm.',
      leaves: 'Drie deelblaadjes met een klein steunblaadje en korte middelste steeltje.',
      flower: 'Kleine gele vlinderbloemen in kogelronde hoofden.',
      habitat: 'Droge graslanden, bermen, akkers en puin.',
      flowering: 'April-september.',
      distribution: 'Algemeen in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Liggende klaver en klavers; hopklaver heeft zwarte rijpe peulen.',
      ecosystemRole: 'Nectarbron en stikstoffixerend met wortelknolletjes.',
      fact: 'De rijpe zwarte peultjes zitten vaak compact rond de bloeistengel.',
      story: 'Na bloei kleurijkt het bloemhoofd van geel naar zwartbruin.',
      history: 'Hopklaver werd vanouds als laagblijvende voeder- en bodemverbeteraar gewaardeerd.',
      edibility: 'Traditioneel als jong groen gebruikt, maar vaste herkenning en geen bespoten groeiplaats zijn noodzakelijk.',
      medicinalUse: 'Geen goed onderbouwd medisch gebruik.'
    }, [
      'Ronde gele bloemhoofdjes.',
      'Drie kleine deelblaadjes.',
      'Zwarte gekromde peulen na rijping.'
    ], ['black medick']),

    createPlant('liggende-klaver', 'Liggende klaver', 'Trifolium campestre', {
      family: 'Fabaceae',
      growthForm: 'Eenjarige liggende of opgaande kruidplant.',
      height: '10-30 cm.',
      leaves: 'Drie deelblaadjes; het middenblaadje heeft een duidelijk steeltje.',
      flower: 'Rondachtige gele bloemhoofdjes die later bruin worden.',
      habitat: 'Droge graslanden, heide, duinen en zanderige bermen.',
      flowering: 'Mei-september.',
      distribution: 'Lokaal in zandige delen van Nederland.',
      rarity: 'Plaatselijk.',
      lookalikes: 'Hopklaver; liggende klaver heeft groter middenblaadje en andere peulvorm.',
      ecosystemRole: 'Nectarbron en bodemverbeteraar via stikstoffixatie.',
      fact: 'De gele bloemhoofdjes verwelken langzaam tot donkerbruine bollen.',
      story: 'Op schrale zandranden kan ze tussen dun gras bloeien.',
      history: 'Liggende klaver komt van nature voor in schrale graslanden en werd ook als voederplant benut.',
      edibility: 'Niet als hoofdvoedsel; jonge plantdelen worden soms als klaver verwant gebruikt, maar doseerspecificatie ontbreekt.',
      medicinalUse: 'Geen betrouwbare medicinale toepassing.'
    }, [
      'Drie deelblaadjes met lang middelste steeltje.',
      'Kleine gele ronde bloemhoofden.',
      'Liggende tot matig opgaande habitus.'
    ], ['hop trefoil']),

    createPlant('penningkruid', 'Penningkruid', 'Lysimachia nummularia', {
      family: 'Primulaceae',
      growthForm: 'Overblijvende kruipende plant met wortelende stengels.',
      height: '5-15 cm hoog; stengels langer kruipend.',
      leaves: 'Ronde, muntsymmetrische bladeren tegenover elkaar.',
      flower: 'Enkele grote gele bloemen in bladoksels.',
      habitat: 'Nat grasland, sloten, oevers en vochtige struwelen.',
      flowering: 'Juni-juli.',
      distribution: 'Inheems en plaatselijk aangeplant; verspreid.',
      rarity: 'Niet overal algemeen.',
      lookalikes: 'Grote wederik; penningkruid is kruipend met ronde tegenoverstaande bladeren.',
      ecosystemRole: 'Bedekt natte bodem en ondersteunt kleine insecten.',
      fact: 'De bladvorm inspireerde de oude naam geldkruid.',
      story: 'In natte tuinen kruipt het als groene munten door.',
      history: 'Penningkruid werd vroeger ook als sierplant rond vijvers en in vochtige tuinen geplant.',
      edibility: 'Traditioneel als eetbare plant genoemd, maar vaste determinatie en groeiplaatscontrole zijn nodig; niet op grote schaal eten.',
      medicinalUse: 'Historisch bij huid- en darmproblemen gebruikt; onvoldoende bewijs.'
    }, [
      'Ronde muntsymmetrische bladeren.',
      'Kruipende wortelende stengels.',
      'Losse gele bloemen in de bladoksels.'
    ], ['creeping-jenny']),

    createPlant('sint-janskruid', 'Sint-janskruid', 'Hypericum perforatum', {
      family: 'Hypericaceae',
      growthForm: 'Overblijvend rechtopstaand kruid.',
      height: '30-90 cm.',
      leaves: 'Langwerpig, tegenoverstaand en met doorzichtige puntjes.',
      flower: 'Felgele vijfbladige bloemen met lange zwarte stippen.',
      habitat: 'Droge graslanden, bermen, bosranden en heide.',
      flowering: 'Juni-september.',
      distribution: 'Vrij algemeen in Nederland.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Andere hoerders en teunisbloem; zwarte stippen op kroonbladen onderscheiden.',
      ecosystemRole: 'Nectar en stuifmeel voor bijen, kevers en vliegen.',
      fact: 'Doorzichtige klieren in de bladeren lijken gaten wanneer ze tegen licht worden gehouden.',
      story: 'De bloemen bevatten op papieren deel gekleurde olieklieren.',
      history: 'Sint-janskruid is al eeuwenlang bekend uit Europese kruidengeneeskundige tradities.',
      edibility: 'Niet als eigen verzamelde voeding of thee gebruiken.',
      medicinalUse: 'Geneesmiddelen met sint-janskruid kunnen veel medicatie en hormonale anticonceptie beïnvloeden; alleen op medische aanwijzing.'
    }, [
      'Doorzichtige puntjes in de bladeren.',
      'Zwart gestippelde kroonbladen.',
      'Felgele bloemen met lange meeldraden.'
    ], ['perforate St John\'s-wort']),

    createPlant('grote-teunisbloem', 'Grote teunisbloem', 'Oenothera glazioviana', {
      family: 'Onagraceae',
      growthForm: 'Tweejarige, rechtopstaande ruige plant.',
      height: '50-150 cm.',
      leaves: 'Lancetvormig tot langwerpig, onderzijde soms roodspettig.',
      flower: 'Grote heldergele bloemen die in de avond opengaan.',
      habitat: 'Zandige akkers, duinen, spoorbermen en open puin.',
      flowering: 'Juni-september.',
      distribution: 'Verwilderd en plaatselijk algemeen.',
      rarity: 'Niet zeldzaam.',
      lookalikes: 'Andere teunisbloemen; grote bloemetjes en rode knopkleur onderscheiden.',
      ecosystemRole: 'Avond- en nachtbloem voor nachtvlinders en andere insecten.',
      fact: 'Na één nacht verwelkt de grote gele bloem vaak paarsrood.',
      story: 'De bloem opent zich kenmerkend op warme, stille avonden.',
      history: 'Teunisbloemen kwamen uit Noord-Amerika naar Europa en raakten hier verwilderd.',
      edibility: 'Wortels en zaden worden historisch gebruikt, maar niet zonder zéker determineren en deskundige voorbereiding.',
      medicinalUse: 'Teunisbloemolie wordt commercieel gebruikt; geneesmiddelvorm en dosering moeten op medische basis worden gekozen.'
    }, [
      'Zeer grote gele avondbloemen.',
      'Knoopjes kunnen rood worden.',
      'Tweejarige ruige basale rozet.'
    ], ['large-flowered evening primrose']),

    createPlant('grote-wederik', 'Grote wederik', 'Lysimachia vulgaris', {
      family: 'Primulaceae',
      growthForm: 'Overblijvende rechtopstaande moeras- en oeverplant.',
      height: '80-150 cm.',
      leaves: 'Lijn- tot lancetvormig, tegenoverstaand of in kransen.',
      flower: 'Gele sterrenvormige bloemen in grote eindtrossen.',
      habitat: 'Oevers, moerasbos, rietlanden en natte struwelen.',
      flowering: 'Juni-september.',
      distribution: 'Algemeen in natte delen van Nederland.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Kleine wederik is kleiner en heeft een behaarde stengel.',
      ecosystemRole: 'Nectarbron voor bijen, vliegen en vlinders.',
      fact: 'De bladeren hebben vaak donkere stipjes en staan kransachtig.',
      story: 'In natte randen vormt de plant lange gele bloeipluimen.',
      history: 'Grote wederik werd vroeger gebruikt als verfplant voor gele tinten.',
      edibility: 'Niet als voornaam eetgewas gebruiken; verwarring met andere kruiden is mogelijk.',
      medicinalUse: 'Historisch gebruikt bij kleine wondjes en darmklachten; wetenschappelijk onvoldoende onderbouwd.'
    }, [
      'Lange opgaande stengel.',
      'Gele stervormige bloemen in eindtrossen.',
      'Bladeren staan tegenover elkaar of in kransen.'
    ], ['yellow loosestrife']),

    createPlant('koningskaars', 'Koningskaars', 'Verbascum thapsus', {
      family: 'Scrophulariaceae',
      growthForm: 'Tweejarige wolharige plant met sterke bloeistengel.',
      height: '50-200 cm.',
      leaves: 'Zeer grote, zacht wollige lancetvormige bladeren.',
      flower: 'Kleine gele bloemen dicht opeen in lange bloeiaars.',
      habitat: 'Zandige, open en verstorde grond.',
      flowering: 'Juni-september.',
      distribution: 'Plaatselijk in Nederland.',
      rarity: 'Niet overal algemeen.',
      lookalikes: 'Zwarte toorts; koningskaars heeft zeer wollige ronde bladbasis en langere aar.',
      ecosystemRole: 'Nectarbron voor bijen en bestuivende insecten.',
      fact: 'De wollige bladeren werden vroeger als kaarsachtige lont gebruikt.',
      story: 'Na de eerste groeijaar stijgt een indrukwekkende aar uit de rozet.',
      history: 'De droge bloeistengels werden vroeger als fakkels gebruikt; de plant kreeg daardoor haar naam.',
      edibility: 'Niet als gewone thee of kookgroen gebruiken; stofdeeltjes en verwarring zijn risico.',
      medicinalUse: 'Historisch bij hoest gebruikt; filteren en advies zijn belangrijk door irriterende haren.'
    }, [
      'Dikke viltige bloeistengel.',
      'Grote wollige bladeren.',
      'Dichte lange aar met gele bloemen.'
    ], ['great mullein']),

    createPlant('zwarte-toorts', 'Zwarte toorts', 'Verbascum nigrum', {
      family: 'Scrophulariaceae',
      growthForm: 'Overblijvend tot tweejarig rechtopstaand kruid.',
      height: '50-120 cm.',
      leaves: 'Langwerpig hartvormig met gekartelde rand en donkergroene bovenkant.',
      flower: 'Geel met paarse meeldraadtoefjes in lange aren.',
      habitat: 'Droge bermen, bosranden, puin en kalkrijke wegbermen.',
      flowering: 'Juni-september.',
      distribution: 'Plaatselijk algemeen in zuidelijk Nederland.',
      rarity: 'Lokaal voorkomend.',
      lookalikes: 'Koningskaars; minder wollig en met paarse meeldraden.',
      ecosystemRole: 'Bevoorrecht nectar voor bijen en kleine bestuivers.',
      fact: 'De paarse haren op de meeldraden zijn duidelijk zichtbaar.',
      story: 'De bloeiaar kan lang na de eerste bloei gele bloemen blijven dragen.',
      history: 'Toortsen werden vroeger gebruikt als fakkels en als opvallende tuinplanten.',
      edibility: 'Niet als eetbare plant of zelfgemaakte thee gebruiken.',
      medicinalUse: 'Traditioneel bij hoest gebruikt, maar bewijs beperkt en huid- en stofgevoeligheid mogelijk.'
    }, [
      'Gele bloemen met paarse meeldraadtoefjes.',
      'Donkergroene, minder wollige bladeren.',
      'Lange rechtopgaande bloeiaar.'
    ], ['dark mullein']),

    createPlant('vlasbekje', 'Vlasbekje', 'Linaria vulgaris', {
      family: 'Plantaginaceae',
      growthForm: 'Overblijvend kruid met rechtopgaande, vaak vertakte stengels.',
      height: '20-80 cm.',
      leaves: 'Smal lijnvormig, blauwgroen en dicht langs de stengel.',
      flower: 'Geel, lipbloemig met lange spoor en oranje zweem.',
      habitat: 'Droge bermen, akkers, spoorwegen en zanderige grond.',
      flowering: 'Juni-september.',
      distribution: 'Vrij algemeen in Nederland.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Echt leeuwenbekje en andere linaria; het vlasbekje heeft gele lip en lange spoor.',
      ecosystemRole: 'Nectar voor hommels en andere bestuivers.',
      fact: 'Alleen sterke hommels openen de gesloten bloesem makkelijk.',
      story: 'De felgele bloei bedekt vaak kale spoorbermen.',
      history: 'Vlasbekje werd vroeger als sierplant gekweekt en verwilderde op open zandgrond.',
      edibility: 'Niet eetbaar; niet verzamelen voor thee of voedsel.',
      medicinalUse: 'Historisch als lever- en huidmiddel gebruikt, maar giftstoffen en beperkte veiligheid.'
    }, [
      'Geel lipbloemige bloem met spoor.',
      'Smalle blauwgroene bladeren.',
      'Dichte bloeitak in zandige bermen.'
    ], ['common toadflax']),

    createPlant('moerasdroogbloem', 'Moerasdroogbloem', 'Gnaphalium uliginosum', {
      family: 'Asteraceae',
      growthForm: 'Eenjarig, liggend tot rechtopstaand wollig kruid.',
      height: '5-25 cm.',
      leaves: 'Smal, grijsgroen en wollig behaard.',
      flower: 'Kleine geelbruine knopjes in wollige groepen.',
      habitat: 'Natte akkers, modderige weilanden, poelbodems en trappaden.',
      flowering: 'Juli-september.',
      distribution: 'Vrij algemeen op natte open grond.',
      rarity: 'Niet overal algemeen.',
      lookalikes: 'Viltige en gewone droogbloemen; moerasdroogbloem heeft wollige bladeren en natte habitat.',
      ecosystemRole: 'Pionier op kaalblijvende modder, kleine bestuivers kunnen bloemgroen bezoeken.',
      fact: 'De soort verschijnt vaak als het zompige terrein droogvalt.',
      story: 'Na regen kan het korte plantje snel in modderige sporen opkomen.',
      history: 'De soort was bekend als pionier van natte, tijdelijk droogvallende akkers.',
      edibility: 'Niet als eetbare plant gebruiken.',
      medicinalUse: 'Geen goed onderbouwde medicinale toepassing.'
    }, [
      'Wollige grijsgroene bladeren.',
      'Kleine bruingeel knopachtige bloemgroepjes.',
      'Groeit op natte open bodem.'
    ], ['marsh cudweed']),

    createPlant('heelblaadjes', 'Heelblaadjes', 'Pulicaria dysenterica', {
      family: 'Asteraceae',
      growthForm: 'Overblijvend, rechtopstaand wollig kruid.',
      height: '30-80 cm.',
      leaves: 'Lancetvormig, grijsgroen en met hartvormige stengelomvatting.',
      flower: 'Gele composietenbloem met lange smalle straalbloemen.',
      habitat: 'Vochtige graslanden, dijken, sloten en natte wegbermen.',
      flowering: 'Juli-september.',
      distribution: 'Vooral in natte, warme gebieden en placeelelijk in Nederland.',
      rarity: 'Niet overal algemeen.',
      lookalikes: 'Kleine zoogbloem en andere gele composieten; pijl- tot hartvormige basale bladeren onderscheiden.',
      ecosystemRole: 'Late nectarbron voor bijen, vlinders en vliegen.',
      fact: 'De soort verspreidt zich via ondergrondse uitlopers.',
      story: 'Op natte dijken kan ze in late zomer geel oplichten.',
      history: 'Heelblaadjes werd vroeger in volksgeneeskundige tradities genoemd, onder meer bij dysenterie.',
      edibility: 'Niet als eetbare plant gebruiken.',
      medicinalUse: 'Historisch als werkmiddel gebruikt; geen veilige medicinale toepassing aangetoond.'
    }, [
      'Geel composietenbloemhoofd met lange smalle stralen.',
      'Grijs wollige lancetbladeren.',
      'Groeit in natte gras- en oevervegetatie.'
    ], ['common fleabane']),

    createPlant('knikkend-tandzaad', 'Knikkend tandzaad', 'Bidens cernua', {
      family: 'Asteraceae',
      growthForm: 'Eenjarige rechtopstaande oeverplant.',
      height: '20-100 cm.',
      leaves: 'Tegenoverstaand, langwerpig en gekarteld, zonder duidelijke bladsteel.',
      flower: 'Gele knikkende bloemhoofdjes; straalbloemen kunnen ontbreken.',
      habitat: 'Modderige oevers, plassen, moeras en natte akkers.',
      flowering: 'Juli-september.',
      distribution: 'Plaatselijk in natte delen van Nederland.',
      rarity: 'Niet overal algemeen.',
      lookalikes: 'Lelijke bidens en andere tandzaden; knikkend hoofd en tegenoverstaande bladeren.',
      ecosystemRole: 'Nectarbron voor late insecten en zaadvoedsel voor vogels.',
      fact: 'De twee graatvormige uitsteeksels aan de vrucht haken aan dieren.',
      story: 'Na bloei buigt het hoofd vaak duidelijk naar de modder.',
      history: 'De naam tandzaad verwijst naar de haakvormige uitsteeksels aan de zaden.',
      edibility: 'Niet als eetbare of medicinale plant gebruiken.',
      medicinalUse: 'Geen vastgelegde veilige medicinale toepassing.'
    }, [
      'Knikkend geel bloemhoofd.',
      'Tegenoverstaande lange bladeren.',
      'Vruchtjes hebben teruggebogen haken.'
    ], ['nodding bur-marigold']),

    createPlant('boerenwormkruid', 'Boerenwormkruid', 'Tanacetum vulgare', {
      family: 'Asteraceae',
      growthForm: 'Overblijvend rechtopstaand kruid met sterk vertakte stengels.',
      height: '50-150 cm.',
      leaves: 'Diep veerdelend en gezaagd; aromatisch bij kneuzing.',
      flower: 'Kleine gele bolvormige bloemhoofdjes in grote schermvormige trossen.',
      habitat: 'Berm, akker, spoor, puin en oever.',
      flowering: 'Juli-september.',
      distribution: 'Algemeen in Nederland.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Duizendblad; boerenwormkruid heeft gele knooppjes zonder witte stralen.',
      ecosystemRole: 'Bloembezoeker voor bijen, vliegen en vlinders.',
      fact: 'Het bevat sterke vluchtige oliën.',
      story: 'De stengel kan op veel oude akkergronden als dichte gele pluim staan.',
      history: 'Boerenwormkruid werd vroeger als middel tegen wormen gebruikt, maar is giftig.',
      edibility: 'Niet veilig als kruid of thee; plant bevat giftige thujonachtige stoffen.',
      medicinalUse: 'Historisch als wormmiddel gebruikt, maar kan vergiftiging en zenuwklachten veroorzaken.'
    }, [
      'Geel knopvormige bloemhoofdjes.',
      'Diep veerdelende aromatische bladeren.',
      'Hoge, sterk vertakte stengel.'
    ], ['tansy']),

    createPlant('klein-hoefblad', 'Klein hoefblad', 'Tussilago farfara', {
      family: 'Asteraceae',
      growthForm: 'Overblijvend kruid met opkomende bladloze bloeistengels.',
      height: '10-30 cm bij bloei; bladeren later 10-30 cm.',
      leaves: 'Grof hoekig, hoefijzervormig, grijs wollig onder.',
      flower: 'Eenzelfde gele composietenbloemen op schubachtige stengels.',
      habitat: 'Kleigrond, oevers, akkers, sleuven en kale steilwanden.',
      flowering: 'Februari-april.',
      distribution: 'Vrij algemeen op natte, kleiige grond.',
      rarity: 'Niet overal algemeen.',
      lookalikes: 'Grote paardenbloem en gele paardensterretjes; hoefblad heeft grote hoefvormige blad en vroege bloei.',
      ecosystemRole: 'Vroege nectar- en stuifmeelbron.',
      fact: 'Bloemen verschijnen vóór de bladeren.',
      story: 'Na een kale wintergrond komen gele bloemen vaak als eerste omhoog.',
      history: 'Klein hoefblad werd traditioneel als hoestmiddel gebruikt, al is inwendig gebruik onveilig.',
      edibility: 'Bladeren worden vroeger gestoomd gebruikt, maar bevatten pyrrholizidine-alkaloïden; niet veilig voor voedsel.',
      medicinalUse: 'Traditioneel bij hoest gebruikt, maar levergiftig bij interne gebruik en niet aanbevelen.'
    }, [
      'Gele composietenbloemen voor de bladeren.',
      'Grote hoefvormige gekartelde bladeren.',
      'Wollige onderzijde van het blad.'
    ], ['coltsfoot']),

    createPlant('klein-kruiskruid', 'Klein kruiskruid', 'Senecio vulgaris', {
      family: 'Asteraceae',
      growthForm: 'Eenjarig, rechtopstaand en snel groeiend kruid.',
      height: '10-40 cm.',
      leaves: 'Veerlobbig, vleziger dan veel andere kruiskruiden.',
      flower: 'Kleine gele buisbloempjes, straalbloemen meestal ontbrekend.',
      habitat: 'Tuin, akker, berm, puin en verstoorde grond.',
      flowering: 'Het hele jaar bij milde omstandigheden.',
      distribution: 'Zeergemeenschappelijk in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Groot kruiskruid en Jacobskruiskruid; kleiner met vrijwel geen straalbloemen.',
      ecosystemRole: 'Voedsel voor blad- en rupsinsecten.',
      fact: 'Het plant zich sterk uit met eigen zaad.',
      story: 'Het kan op betegelde tuinen het hele jaar bloeien.',
      history: 'Klein kruiskruid is al lang een algemeen onkruid van tuinen en akkers.',
      edibility: 'Giftig door pyrrolizidine-alkaloïden; niet eten.',
      medicinalUse: 'Niet veilig gebruiken; lang internaal gebruik kan leververstoring veroorzaken.'
    }, [
      'Kleine gele bloemknoppen zonder duidelijke kroonbladen.',
      'Diep gelobde bladeren.',
      'Zeer algemene tuinen en akkeronkruid.'
    ], ['common groundsel']),

    createPlant('jacobskruiskruid', 'Jacobskruiskruid', 'Jacobaea vulgaris', {
      family: 'Asteraceae',
      growthForm: 'Tweejarige of overblijvende rechtopstaande plant.',
      height: '30-100 cm.',
      leaves: 'Diep veerspletig, vaak guldenbloemig, onderzijde donker.',
      flower: 'Gele stervormige bloemhoofdjes met duidelijke stralen.',
      habitat: 'Droge graslanden, duinen, bermen en weilanden.',
      flowering: 'Juni-november.',
      distribution: 'Algemeen in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Viltig kruiskruid en andere geelbloeiende kruiskruiden.',
      ecosystemRole: 'Vroege tot late nectarbron en waardplant voor rupsen.',
      fact: 'Bevat zware pyrrolizidine-alkaloïden die vooral in veeproblemen kunnen veroorzaken.',
      story: 'In augustus heeft het veel wegbermen met gele punten gekleurd.',
      history: 'Jacobskruiskruid is genoemd naar de bloeitijd rond Sint-Jacob en werd gewaardeerd als insectenplant.',
      edibility: 'Sterk giftig voor mens en vee; niet eten.',
      medicinalUse: 'Niet gebruiken als zelfmedicijn; levergiftige stoffen en accumulatiegevaar.'
    }, [
      'Diep veerspletige bladeren.',
      'Stervormige gele bloemhoofdjes.',
      'Hoge rechtopgaande stengel.'
    ], ['common ragwort']),

    createPlant('gewoon-biggekruid', 'Gewoon biggekruid', 'Hypochaeris radicata', {
      family: 'Asteraceae',
      growthForm: 'Overblijvende rozetplant met vertakte bladrozetstengels.',
      height: '20-60 cm.',
      leaves: 'Grof getand, vaak ruw behaard en in basale rozet.',
      flower: 'Heldergele lintbloemen op holle vertakte stengels.',
      habitat: 'Graslanden, bermen, gazons en heide.',
      flowering: 'Mei-september.',
      distribution: 'Algemeen in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Gewoon en zomer leeuwentand; biggekruid heeft hariger bladrozet en vaak vertakte bloemstengel.',
      ecosystemRole: 'Nectar en stuifmeel voor bijen en vliegen.',
      fact: 'De bloemen sluiten of draaien zich bij bewolking en in de namiddag.',
      story: 'Na maaien kan de lage rozet nog lang tussen gras staan.',
      history: 'De Nederlandse naam verwijst naar de varkensachtige naamgeving van deze rozetplant.',
      edibility: 'Jonge bladeren kunnen gegeten worden als salade, maar uitsluitend na zeker determinatie en zonder besmetting.',
      medicinalUse: 'Geen goed onderbouwd medisch gebruik.'
    }, [
      'Ruig behaarde basale rozetbladeren.',
      'Holle vertakte bloemstengels.',
      'Gele lintbloemen die bij bewolking sluiten.'
    ], ['catsear']),

    createPlant('kompassla', 'Kompassla', 'Lactuca serriola', {
      family: 'Asteraceae',
      growthForm: 'Een- tot tweejarige rechtopstaande distelachtige plant.',
      height: '50-150 cm.',
      leaves: 'Vaak verticaal staand, veerspletig en met stekelige rand.',
      flower: 'Kleine bleke gele lintbloemen in losse pluimen.',
      habitat: 'Akker, spoor, berm, puin en stedelijke verstoring.',
      flowering: 'Juli-september.',
      distribution: 'Plaatselijk in Nederland.',
      rarity: 'Niet overal algemeen.',
      lookalikes: 'Gewone sla en akkerkool; kompassla heeft stekelige onderbladnerf en milk sap.',
      ecosystemRole: 'Biedt stuifmeel en nectar aan kleine insecten.',
      fact: 'In volle zon staan veel bladeren min of meer noord-zuid.',
      story: 'De witte melksaplucht kan in akkerpaden sterk opvallen.',
      history: 'De naam kompassla verwijst naar de opvallende noord-zuidstand van de bladeren.',
      edibility: 'Niet als veilige wilde sla gebruiken; verwarring en de melksap kunnen onprettig zijn.',
      medicinalUse: 'Historisch als sedatief kruid genoemd; niet gebruiken als zelfmedicijn.'
    }, [
      'Bladeren staan vaak noord-zuid.',
      'Stekelig op de middennerf.',
      'Melksap en bleke gele lintbloemen.'
    ], ['prickly lettuce']),

    createPlant('paardenbloem', 'Paardenbloem', 'Taraxacum officinale aggr.', {
      family: 'Asteraceae',
      growthForm: 'Overblijvende rozetplant met melksap.',
      height: '5-40 cm.',
      leaves: 'Diep veerspletig en in basale rozet.',
      flower: 'Enkel groot gele lintbloemhoofdje op holle stengel.',
      habitat: 'Gazons, bermen, akkers, grasland en tuinen.',
      flowering: 'Februari-november.',
      distribution: 'Zeergemeenschappelijk in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Paardenbloem-like leeuwenbek en biggekruid; holle stengel en samenhangend hoofdje.',
      ecosystemRole: 'Vroege nectarbron en voedsel voor blad- en bloemzaden.',
      fact: 'Een hoofdje bestaat uit veel lintbloempjes.',
      story: 'De windverspreide parachutes zijn een bekend lentebeeld.',
      history: 'Paardenbloembladeren en wortels werden eeuwenlang als voorjaarsgroente gebruikt.',
      edibility: 'Bladeren en wortels worden gegeten, maar oogst alleen op schone, onbespoten grond.',
      medicinalUse: 'Traditioneel bij waterophoping en spijsvertering gebruikt; onvoldoende bewijs voor therapie.'
    }, [
      'Diep ingesneden rozetbladeren.',
      'Holle bladloze bloemstengel.',
      'Bolletjes met gevederde zaden.'
    ], ['common dandelion']),

    createPlant('akkerkool', 'Akkerkool', 'Lapsana communis', {
      family: 'Asteraceae',
      growthForm: 'Eenjarig rechtopstaand kruid.',
      height: '30-100 cm.',
      leaves: 'Onderste gelobd en pijlvormig, bovenste smaller.',
      flower: 'Kleine bleke gele lintbloemen in losse vertakte trossen.',
      habitat: 'Akker, tuin, berm, puin en voedselrijke bosschaduw.',
      flowering: 'Mei-september.',
      distribution: 'Wijdverspreid in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Paardenbloem en kompassla; akkerkool heeft losse kleine bloemhoofdjes en geen holle hoofdsteel.',
      ecosystemRole: 'Later nectar voor insecten en voedsel voor rupsen.',
      fact: 'De soort heeft geen melkachtige stengel bij beschadiging.',
      story: 'De losse bloemtakken staan vaak boven basale hazelaarbladvormen.',
      history: 'Akkerkool is vanouds een algemeen kruid op akkers en langs hagen.',
      edibility: 'Jonge bladeren worden historisch gebruikt als saladegroen; alleen op onbespoten locaties en na zekere determinatie.',
      medicinalUse: 'Geen betrouwbare medische toepassing.'
    }, [
      'Kleine bleke gele bloemhoofdjes.',
      'Grotendeels ongetande smalle topbladeren.',
      'Geen melksap bij breuk.'
    ], ['nipplewort']),

    createPlant('klein-streepzaad', 'Klein streepzaad', 'Crepis capillaris', {
      family: 'Asteraceae',
      growthForm: 'Eenjarig of kortlevend rechtopstaand kruid.',
      height: '20-70 cm.',
      leaves: 'Diep veerdelig aan de basis, kleiner en pijlvormig aan de stengel.',
      flower: 'Kleine gele lintbloemhoofdjes in los vertakte trossen.',
      habitat: 'Droge graslanden, bermen, akkers en puin.',
      flowering: 'Mei-september.',
      distribution: 'Algemeen in Nederland.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Gewoon biggekruid en akkerkool; streepzaad heeft vertakte stengel zonder holle hoofdsteel.',
      ecosystemRole: 'Nectarbron voor kleine insecten.',
      fact: 'De rijpe zaden hebben een fijn witte pappus.',
      story: 'Na bloei draagt het kleine witte zaadzwermen op de takken.',
      history: 'Streepzaadsoorten werden vroeger vooral onderscheiden in botanische flora’s en veldgidsen.',
      edibility: 'Niet als eetbare plant aanbevolen; onder andere composieten kunnen verwarrend lijken.',
      medicinalUse: 'Geen goed onderbouwde medicinale toepassing.'
    }, [
      'Kleine gele lintbloemhoofdjes.',
      'Diep ingesneden wortelbladeren.',
      'Los vertakte bloemstengel.'
    ], ['smooth hawksbeard']),

    createPlant('vertakte-leeuwentand', 'Vertakte leeuwentand', 'Leontodon autumnalis', {
      family: 'Asteraceae',
      growthForm: 'Overblijvende rozetplant met vertakte bloemstengels.',
      height: '10-60 cm.',
      leaves: 'Smal diep ingesneden of getand in basale rozet.',
      flower: 'Geel lintbloemhoofdje aan vertakte, bladloze stengel.',
      habitat: 'Grasland, gazon, berm en weiland.',
      flowering: 'Juni-november.',
      distribution: 'Algemeen in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Gewoon biggekruid; vertakte leeuwentand heeft meer vertakte stengels en minder ruige rozet.',
      ecosystemRole: 'Nectarbron voor bijen, vliegen en vlinders.',
      fact: 'Na maaien kan de plant laag opnieuw bloeien.',
      story: 'De lang bloeiende soort houdt weide en berm tot de herfst geel.',
      history: 'Vertakte leeuwentand werd vroeger onder de naam herfstleeuwentand in flora’s beschreven.',
      edibility: 'Jonge bladeren worden historisch gegeten, maar alleen na zekere determinatie.',
      medicinalUse: 'Geen bewezen zelfmedicinale toepassing.'
    }, [
      'Meerdere bloemhoofden aan vertakte stengels.',
      'Smal, ingesneden basale rozetblad.',
      'Lang bloeiend geel lintbloemhoofd.'
    ], ['autumn hawkbit']),

    createPlant('gele-lis', 'Gele lis', 'Iris pseudacorus', {
      family: 'Iridaceae',
      growthForm: 'Overblijvende rijnachtige moerasplant.',
      height: '60-150 cm.',
      leaves: 'Breed, zwaardvormig en rechtop in twee rijen.',
      flower: 'Gele, driedelige lisbloem met brede hangende buitenste delen.',
      habitat: 'Zachte oevers, moerassen, sloten en natte bosranden.',
      flowering: 'Mei-juli.',
      distribution: 'Algemeen in natte delen van Nederland.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Moerasis en gele daglelie; gele lis heeft drie meer uitgesproken hangende bloemdelen.',
      ecosystemRole: 'Voedsel en dekking in oevervegetatie; bestuivers bezoeken de bloemen.',
      fact: 'Rizomen en bladeren kunnen giftige irisine bevatten.',
      story: 'De gele bloemen staan vaak tegen riet en wilgen aan.',
      history: 'Gele lis werd vroeger gekweekt als sierplant en gebruikt voor gele kleurstof.',
      edibility: 'Giftig; rhizoom en sap kunnen braken, pijn en huidreacties veroorzaken.',
      medicinalUse: 'Historisch gebruikt bij huid- en maagklachten, maar niet veilig en niet gebruiken.'
    }, [
      'Brede zwaardvormige bladeren.',
      'Gele lisvormige bloemen.',
      'Groeit in moerassige oevers.'
    ], ['yellow flag']),

    createPlant('muizenoor', 'Muizenoor', 'Pilosella officinarum', {
      family: 'Asteraceae',
      growthForm: 'Kleine overblijvende rozetplant met uitlopers.',
      height: '5-30 cm.',
      leaves: 'Eilandig langwerpig, grijs-wollig aan onder- en bovenzijde.',
      flower: 'Heldergele lintbloemen op een bladloze, zilvergrijze stengel.',
      habitat: 'Droge, schrale graslanden, heide, duinen en wegbermen.',
      flowering: 'Mei-september.',
      distribution: 'Vrij algemeen op droge schrale bodem.',
      rarity: 'Niet overal algemeen.',
      lookalikes: 'Gewoon biggekruid en morgenleeuwentand; muizenoor heeft wollige bladrozet en uitlopers.',
      ecosystemRole: 'Nectar voor kleine bestuivers op schrale grond.',
      fact: 'Uitlopers vormen kleine nieuwe plantjes rond de moederrozet.',
      story: 'De plant vormt bleke, wollige matjes in droog gras.',
      history: 'Muizenoor werd in oude kruidboeken genoemd als sierlijke plant van schrale grond.',
      edibility: 'Niet als voedsel aanbevolen.',
      medicinalUse: 'Historisch als slijkmiddel gebruikt, maar geen veilig aangetoond medicijn.'
    }, [
      'Wollig langwerpig basaal blad.',
      'Uitlopers vormen dochterrozetten.',
      'Eén helder geel lintbloemhoofdje.'
    ], ['mouse-ear hawkweed']),

    createPlant('bijvoet', 'Bijvoet', 'Artemisia vulgaris', {
      family: 'Asteraceae',
      growthForm: 'Overblijvend rechtopstaand kruid met sterk vertakte stengels.',
      height: '50-150 cm.',
      leaves: 'Diep veerspletig, donkergroen boven en wit wollig onder.',
      flower: 'Kleine roodbruine tot gele knopachtige bloemhoofdjes.',
      habitat: 'Bermen, puin, akkers, ruigten en wegbermen.',
      flowering: 'Augustus-september.',
      distribution: 'Algemeen in Nederland.',
      rarity: 'Algemeen.',
      lookalikes: 'Wilde alsem en boerenwormkruid; bijvoet heeft witte bladonderzijde en veerspletige blad.',
      ecosystemRole: 'Late bloeimond en dekking voor insecten.',
      fact: 'De plant verspreidt een scherp kruidige geur bij kneuzing.',
      story: 'Bijvoet staat vaak als zilvergroene plant achter wegbermen.',
      history: 'Bijvoet werd al in de oudheid als kruid en bij rituelen gebruikt.',
      edibility: 'Traditioneel als smaakstof in kleine hoeveelheden, maar niet rauw of zwanger gebruiken; sterk geneesmiddelachtig.',
      medicinalUse: 'Traditioneel gebruikt bij menstruatie; niet veilig voor zwangeren en kan allergie of medicijninteractie geven.'
    }, [
      'Wit wollige bladonderzijde.',
      'Sterke kruidige geur.',
      'Diep veerspletige bladeren.'
    ], ['mugwort']),

    createPlant('grote-lisdodde', 'Grote lisdodde', 'Typha latifolia', {
      family: 'Typhaceae',
      growthForm: 'Grote overblijvende rijstachtige moerasplant met rizomen.',
      height: '100-250 cm.',
      leaves: 'Lange, rechte, zwaardvormige groene bladeren.',
      flower: 'Dicht, bruine mannelijke en vrouwelijke cilinderbloemen boven elkaar.',
      habitat: 'Rietlanden, plassen, sloten, moeras en natte oevers.',
      flowering: 'Juni-juli.',
      distribution: 'Algemeen in natte delen van Nederland.',
      rarity: 'Vrij algemeen.',
      lookalikes: 'Lisdodde; grote lisdodde heeft brede bladeren en lange bruine bloeikolven.',
      ecosystemRole: 'Biedt beschutting voor vogels en insecten en groeit als oeverfilter.',
      fact: 'De rijpe kolven breken open in miljoenen windverspreide zaden.',
      story: 'De bruine kolven staan soms als vanzelf omhoog uit stilstaand water.',
      history: 'Lisdoddebladeren werden traditioneel gevlochten tot matten en manden.',
      edibility: 'Jonge scheuten, wortelstokken en stuifmeel worden traditioneel gebruikt, maar alleen met veilige waterkwaliteit en exacte soortdeterminatie.',
      medicinalUse: 'Historisch bij wond- en bloedingstoepassing genoemd; geen goed onderbouwd medicijn.'
    }, [
      'Lange smalle zwaardbladeren.',
      'Dikke bruine cylindervormige bloeikolf.',
      'Hoog opgaande moerasplant.'
    ], ['broadleaf cattail'])
  ]
};
