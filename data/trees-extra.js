import { createTree } from './trees.js';
import { treeDetailsById } from './trees-details-extra.js';

const rawAdditionalTreeSets = [
  {
    id: 'bomen-2',
    name: 'Bomen 2',
    species: [
      createTree('papiersdoorn', 'Papiersdoorn', 'Acer griseum', 'Paperbark maple', 'samara', [
        'De bast schilfert in dunne, roodbruine papierachtige stroken af.',
        'De drietallige bladeren kleuren in de herfst oranjerood; de vruchten zijn gevleugelde splitvruchten.'
      ]),
      createTree('vederesdoorn', 'Vederesdoorn', 'Acer negundo', 'Box elder', 'samara', [
        'De bladeren zijn geveerd en bestaan meestal uit drie tot zeven deelblaadjes.',
        'De vrouwelijke bomen dragen hangende trossen gevleugelde vruchtjes die vaak tot de winter blijven hangen.'
      ]),
      createTree('fluweelboom', 'Fluweelboom', 'Rhus typhina', 'Staghorn sumac', 'bes', [
        'De grote geveerde bladeren bestaan uit veel gezaagde deelblaadjes.',
        'Dicht behaarde roodbruine twijgen dragen rechtopstaande, fluweelachtige trossen rode steenvruchtjes.'
      ]),
      createTree('duivelswandelstok', 'Duivelswandelstok', 'Aralia elata', 'Japanese angelica tree', 'bes', [
        'De zeer grote, dubbel geveerde bladeren staan aan dikke twijgen met stevige stekels.',
        'In de nazomer verschijnen grote pluimen met kleine donkere besachtige vruchtjes.'
      ]),
      createTree('gewone-vlier', 'Gewone vlier', 'Sambucus nigra', 'Elder', 'bes', [
        'De geveerde bladeren hebben meestal vijf tot zeven gezaagde deelblaadjes.',
        'Vlakke schermen met roomwitte bloemen worden gevolgd door trossen glanzend zwarte bessen.'
      ], true),
      createTree('rode-paardenkastanje', 'Rode paardenkastanje', 'Aesculus × carnea', 'Red horse-chestnut', 'zaad', [
        'De handvormige bladeren bestaan doorgaans uit vijf donker groene deelblaadjes.',
        'Rozerode bloemen staan in rechtopstaande pluimen; de stekelige vruchthulzen bevatten kastanjebruine zaden.'
      ]),
      createTree('witte-paardenkastanje', 'Witte paardenkastanje', 'Aesculus hippocastanum', 'Horse-chestnut', 'zaad', [
        'De grote handvormige bladeren hebben meestal vijf tot zeven deelblaadjes.',
        'Witte bloemen met gele en later rode vlekken staan in rechtopstaande pluimen; de vrucht bevat glanzende kastanjes.'
      ]),
      createTree('hartnoot', 'Hartnoot', 'Juglans ailantifolia var. cordiformis', 'Heartnut', 'noot', [
        'De geveerde bladeren zijn groot en hebben doorgaans elf tot zeventien fijngezaagde deelblaadjes.',
        'De ronde, dikschalige noten hebben een karakteristieke hartvormige doorsnede.'
      ]),
      createTree('zwarte-walnoot', 'Zwarte walnoot', 'Juglans nigra', 'Black walnut', 'noot', [
        'De geveerde bladeren zijn lang en bestaan vaak uit vijftien tot drieëntwintig deelblaadjes.',
        'De ronde noten zitten in een dikke groene bolster en hebben een zeer harde, diep gegroefde schaal.'
      ]),
      createTree('gewone-walnoot', 'Gewone walnoot', 'Juglans regia', 'Persian walnut', 'noot', [
        'De geveerde bladeren bestaan meestal uit vijf tot negen grote, gaafrandige deelblaadjes.',
        'De gerimpelde noot zit in een groene bolster die bij rijping openvalt.'
      ]),
      createTree('kaukasische-vleugelnoot', 'Kaukasische vleugelnoot', 'Pterocarya fraxinifolia', 'Caucasian wingnut', 'samara', [
        'De geveerde bladeren kunnen meer dan twintig fijngezaagde deelblaadjes dragen.',
        'Lange hangende vruchtaren bestaan uit kleine nootjes met twee opvallende zijvleugels.'
      ]),
      createTree('erwtenboompje', 'Erwtenboompje', 'Caragana arborescens', 'Siberian peashrub', 'zaad', [
        'De geveerde bladeren bestaan uit meerdere paren kleine, gaafrandige deelblaadjes.',
        'Gele vlinderbloemen groeien uit tot smalle peulen die bij rijping openspringen.'
      ]),
      createTree('okkernoot', 'Okkernoot', 'Juglans regia', 'Persian walnut', 'noot', [
        'De geveerde bladeren bestaan meestal uit vijf tot negen grote, gaafrandige deelblaadjes.',
        'De gerimpelde noot zit in een groene bolster die bij rijping openvalt.'
      ]),
      createTree('witte-bitternoot', 'Witte bitternoot', 'Carya cordiformis', 'Bitternut hickory', 'noot', [
        'De geveerde bladeren hebben meestal zeven tot elf smalle, gezaagde deelblaadjes.',
        'De bittere noot heeft een dunne, gladde bolster met vier naden en een karakteristieke hartvormige basis.'
      ]),
      createTree('amerikaanse-christusdoorn', 'Amerikaanse christusdoorn', 'Gleditsia triacanthos', 'Honey locust', 'zaad', [
        'De samengestelde bladeren zijn enkel of dubbel geveerd; sommige stammen dragen vertakte doorns.',
        'De vrouwelijke bomen vormen lange, vaak gedraaide peulen met zaden in zoetig vruchtvlees.'
      ]),
      createTree('honingboom', 'Honingboom', 'Styphnolobium japonicum', 'Japanese pagoda tree', 'zaad', [
        'De geveerde bladeren bestaan uit zeven tot zeventien gaafrandige deelblaadjes.',
        'De roomwitte bloemen staan in grote pluimen; de peulen zijn tussen de zaden ingesnoerd.'
      ]),
      createTree('waterers-goudenregen', 'Waterers goudenregen', 'Laburnum × watereri', 'Waterer’s laburnum', 'zaad', [
        'De drietallige bladeren bestaan uit ovale, gaafrandige deelblaadjes.',
        'Lange hangende trossen gele bloemen worden gevolgd door smalle, afgeplatte peulen.'
      ]),
      createTree('robinia', 'Robinia', 'Robinia pseudoacacia', 'Black locust', 'zaad', [
        'De geveerde bladeren hebben veel ovale deelblaadjes en de twijgen dragen vaak gepaarde doorns.',
        'Geurige witte vlinderbloemen hangen in trossen; platte peulen blijven lang aan de boom hangen.'
      ]),
      createTree('goudenregen', 'Goudenregen', 'Laburnum anagyroides', 'Common laburnum', 'zaad', [
        'De bladeren zijn drietallig met ovale, zacht behaarde deelblaadjes.',
        'Gele bloemen hangen in lange trossen; de peulen zijn plat en donkerbruin bij rijping.'
      ]),
      createTree('gewone-es', 'Gewone es', 'Fraxinus excelsior', 'European ash', 'samara', [
        'De tegenoverstaande geveerde bladeren hebben meestal zeven tot dertien gezaagde deelblaadjes.',
        'De enkelvoudige, smalle gevleugelde vruchtjes hangen in trossen en blijven vaak tot de winter zitten.'
      ], true),
      createTree('pluimes', 'Pluimes', 'Fraxinus ornus', 'Manna ash', 'samara', [
        'De tegenoverstaande geveerde bladeren bestaan meestal uit vijf tot negen gezaagde deelblaadjes.',
        'De opvallend geurende witte bloemen staan in dichte pluimen; de vruchtjes zijn smalle gevleugelde nootjes.'
      ]),
      createTree('chinese-waaierpalm', 'Chinese waaierpalm', 'Trachycarpus fortunei', 'Chinese windmill palm', 'bes', [
        'De grote, ronde bladeren zijn waaiervormig en diep in smalle segmenten gedeeld.',
        'De vrouwelijke planten dragen hangende trossen met blauwzwarte, besachtige vruchtjes.'
      ]),
      createTree('wilde-lijsterbes', 'Wilde lijsterbes', 'Sorbus aucuparia', 'Rowan', 'bes', [
        'De geveerde bladeren hebben meestal elf tot negentien gezaagde deelblaadjes.',
        'Dichte trossen oranjerode bessen blijven vaak tot in de winter zichtbaar.'
      ], true),
      createTree('japanse-lijsterbes', 'Japanse lijsterbes', 'Sorbus commixta', 'Japanese rowan', 'bes', [
        'De geveerde bladeren hebben scherp gezaagde deelblaadjes en kleuren vaak rood in de herfst.',
        'De oranjerode bessen staan in brede trossen die na de bladverkleuring opvallen.'
      ]),
      createTree('gedeelde-meelbes', 'Gedeelde meelbes', 'Sorbus × thuringiaca', 'Thuringian whitebeam', 'bes', [
        'De bladeren combineren kenmerken van meelbes en lijsterbes: ze zijn vaak gelobd en geveerd aan de bladvoet.',
        'De onderzijde is viltig en de oranjerode vruchten staan in dichte trossen.'
      ]),
      createTree('tamme-lijsterbes', 'Tamme lijsterbes', 'Sorbus domestica', 'Service tree', 'vrucht', [
        'De geveerde bladeren bestaan uit veel gezaagde deelblaadjes en kleuren geel tot rood in de herfst.',
        'De peervormige of appelvormige vruchten zijn groenbruin met rode blos en worden na narijpen eetbaar.'
      ]),
      createTree('gele-zeepboom', 'Gele zeepboom', 'Koelreuteria paniculata', 'Golden-rain tree', 'zaad', [
        'De geveerde bladeren hebben onregelmatig gelobde of gezaagde deelblaadjes.',
        'Gele zomerbloemen staan in pluimen; de zaden zitten in opgeblazen, papierachtige doosvruchten.'
      ]),
      createTree('hemelboom', 'Hemelboom', 'Ailanthus altissima', 'Tree of heaven', 'zaad', [
        'De zeer grote geveerde bladeren hebben veel deelblaadjes met een paar klierachtige tanden aan de voet.',
        'De vrouwelijke bomen dragen grote trossen roodbruine, gedraaide gevleugelde zaden.'
      ])
    ]
  },
  {
    id: 'bomen-3',
    name: 'Bomen 3',
    species: [
      createTree('spaanse-aak', 'Spaanse aak', 'Acer campestre', 'Field maple', 'samara', [
        'De kleine bladeren zijn meestal vijf gelobd; de lobben hebben ronde uiteinden.',
        'De twee vleugels van de splitvrucht staan vrijwel horizontaal uit elkaar.'
      ], true),
      createTree('japanse-esdoorn', 'Japanse esdoorn', 'Acer palmatum', 'Japanese maple', 'samara', [
        'De handvormige bladeren hebben meestal vijf tot zeven diep ingesneden, spits toelopende lobben.',
        'De gevleugelde splitvruchtjes hangen in paren en kleuren vaak rood bij rijping.'
      ]),
      createTree('streepjesbast-esdoorn', 'Streepjesbast-esdoorn', 'Acer davidii', 'Père David’s maple', 'samara', [
        'De groene stam en takken zijn gemarkeerd met opvallende verticale witte strepen.',
        'De bladeren zijn eirond met drie duidelijke hoofdnerven; de vruchtvleugels staan schuin uiteen.'
      ]),
      createTree('noorse-esdoorn', 'Noorse esdoorn', 'Acer platanoides', 'Norway maple', 'samara', [
        'De handvormige bladeren hebben vijf scherpe lobben en geven bij een afgebroken bladsteel melksap.',
        'De brede vleugels van de splitvrucht staan bijna in een rechte lijn.'
      ]),
      createTree('gewone-esdoorn', 'Gewone esdoorn', 'Acer pseudoplatanus', 'Sycamore maple', 'samara', [
        'De grote, handvormige bladeren hebben vijf grove lobben en een grof gezaagde rand.',
        'De vleugels van de splitvrucht staan in een scherpe hoek; de bast schilfert op latere leeftijd af.'
      ], true),
      createTree('witte-esdoorn', 'Witte esdoorn', 'Acer saccharinum', 'Silver maple', 'samara', [
        'De diep ingesneden bladeren zijn aan de onderzijde opvallend zilverwit.',
        'De gevleugelde vruchtjes zijn groot en rijpen vroeg in het voorjaar.'
      ]),
      createTree('suikeresdoorn', 'Suikeresdoorn', 'Acer saccharum', 'Sugar maple', 'samara', [
        'De bladeren hebben meestal vijf gladrandige lobben en kleuren in de herfst geel, oranje of rood.',
        'De gevleugelde splitvruchtjes staan in een brede hoek en rijpen in de herfst.'
      ]),
      createTree('hulst', 'Hulst', 'Ilex aquifolium', 'English holly', 'bes', [
        'De wintergroene, leerachtige bladeren zijn vaak golvend en stekelig, vooral laag aan de plant.',
        'Vrouwelijke planten dragen glanzend rode bessen; mannelijke en vrouwelijke bloemen staan aan aparte planten.'
      ], true),
      createTree('zwarte-els', 'Zwarte els', 'Alnus glutinosa', 'Common alder', 'zaad', [
        'De ronde bladeren hebben vaak een uitgerande top en zijn kleverig als ze jong zijn.',
        'Houtige, kegelvormige elzenproppen blijven na het vrijkomen van de zaden aan de takken zitten.'
      ], true),
      createTree('hartbladige-els', 'Hartbladige els', 'Alnus cordata', 'Italian alder', 'zaad', [
        'De bladeren zijn breed hartvormig met een lange spitse top en een glanzende bovenzijde.',
        'Kleine houtige elzenproppen hangen in groepjes aan de twijgen.'
      ]),
      createTree('witte-els', 'Witte els', 'Alnus incana', 'Grey alder', 'zaad', [
        'De eironde bladeren zijn spits en hebben een grijsviltige onderzijde.',
        'De kleine houtige elzenproppen blijven na rijping aan de takken hangen.'
      ]),
      createTree('ruwe-berk', 'Ruwe berk', 'Betula pendula', 'Silver birch', 'zaad', [
        'De witte bast krijgt donkere, ruwe scheuren; jonge twijgen hangen vaak sierlijk omlaag.',
        'De driehoekige bladeren zijn dubbel gezaagd en de kleine gevleugelde nootjes zitten in hangende katjes.'
      ], true),
      createTree('zachte-berk', 'Zachte berk', 'Betula pubescens', 'Downy birch', 'zaad', [
        'Jonge twijgen zijn behaard en de bast blijft vaak langer glad en wit dan bij ruwe berk.',
        'De ruitvormige bladeren hebben een dubbel gezaagde rand en dragen kleine gevleugelde nootjes in katjes.'
      ], true),
      createTree('trompetboom', 'Trompetboom', 'Catalpa bignonioides', 'Southern catalpa', 'zaad', [
        'De zeer grote, hartvormige bladeren staan meestal tegenover elkaar of in kransen van drie.',
        'Lange smalle peulen hangen als touwen aan de takken en blijven vaak na bladval zitten.'
      ]),
      createTree('buxus', 'Buxus', 'Buxus sempervirens', 'Common box', 'zaad', [
        'De kleine, tegenoverstaande bladeren zijn wintergroen, leerachtig en gaafrandig.',
        'De kleine doosvrucht heeft drie opstaande hoorntjes en springt bij rijping open.'
      ]),
      createTree('wilde-kardinaalsmuts', 'Wilde kardinaalsmuts', 'Euonymus europaeus', 'European spindle', 'zaadrok', [
        'De tegenoverstaande, fijn gezaagde bladeren kleuren in de herfst rood tot paars.',
        'Roze doosvruchten springen open en tonen zaden met een oranje zaadrok.'
      ], true),
      createTree('gele-kornoelje', 'Gele kornoelje', 'Cornus mas', 'Cornelian cherry', 'vrucht', [
        'De kleine gele bloemen verschijnen vroeg in het voorjaar vóór het uitlopen van de bladeren.',
        'De ovale, glanzend rode steenvruchten rijpen in de nazomer.'
      ]),
      createTree('grootbloemige-kornoelje', 'Grootbloemige kornoelje', 'Cornus florida', 'Flowering dogwood', 'vrucht', [
        'Vier grote witte of roze schutbladen omringen de kleine bloemhoofdjes in het voorjaar.',
        'De rode steenvruchten staan in groepjes en hebben een opvallend bobbelig oppervlak.'
      ]),
      createTree('europese-hopbeuk', 'Europese hopbeuk', 'Ostrya carpinifolia', 'European hop-hornbeam', 'zaad', [
        'De dubbel gezaagde bladeren lijken op haagbeukblad, maar hebben een duidelijk hartvormige bladvoet.',
        'De zaden zitten in hangende, hopachtige trossen van papierachtige schutbladen.'
      ]),
      createTree('haagbeuk', 'Haagbeuk', 'Carpinus betulus', 'European hornbeam', 'zaad', [
        'De eironde bladeren hebben diepe, evenwijdige zijnerven en een dubbel gezaagde rand.',
        'Driebladige schutbladen aan hangende trossen omsluiten de kleine geribde nootjes.'
      ], true),
      createTree('vaantjesboom', 'Vaantjesboom', 'Davidia involucrata', 'Dove tree', 'noot', [
        'De hartvormige, gezaagde bladeren lijken op lindeblad en hebben een behaarde onderzijde.',
        'Twee grote witte schutbladen hangen als vaantjes rond de bloemhoofdjes; de vrucht is een harde noot.'
      ]),
      createTree('hazelaar', 'Hazelaar', 'Corylus avellana', 'European hazel', 'noot', [
        'De ronde tot hartvormige bladeren zijn dubbel gezaagd en zacht behaard.',
        'De eetbare hazelnoten zitten meestal met enkele bijeen in groene, franjeachtige omhulsels.'
      ], true),
      createTree('boomhazelaar', 'Boomhazelaar', 'Corylus colurna', 'Turkish hazel', 'noot', [
        'De bladeren zijn breed eirond, dubbel gezaagd en aan de onderzijde behaard.',
        'De kleine noten zitten in dichte trossen met diep ingesneden, stekelige omhulsels.'
      ]),
      createTree('lambertsnoot', 'Lambertsnoot', 'Corylus maxima', 'Lambert’s hazel', 'noot', [
        'De grote hartvormige bladeren zijn dubbel gezaagd en aan beide zijden behaard.',
        'De hazelnoten zitten in lange, buisvormige omhulsels die de noot grotendeels omsluiten.'
      ]),
      createTree('smalbladige-olijfwilg', 'Smalbladige olijfwilg', 'Elaeagnus angustifolia', 'Russian olive', 'vrucht', [
        'De smalle bladeren en jonge twijgen zijn bedekt met zilverkleurige schubben.',
        'Geurige gele bloemen worden gevolgd door ovale, zilvergele steenvruchten.'
      ])
    ]
  },
  {
    id: 'bomen-4',
    name: 'Bomen 4',
    species: [
      createTree('duindoorn', 'Duindoorn', 'Hippophae rhamnoides', 'Sea-buckthorn', 'bes', [
        'De smalle bladeren hebben een zilverig behaarde onderzijde en staan vaak aan doornige takken.',
        'Vrouwelijke struiken dragen dichte trossen oranje bessen die dicht tegen de twijgen zitten.'
      ], true),
      createTree('tamme-kastanje', 'Tamme kastanje', 'Castanea sativa', 'Sweet chestnut', 'noot', [
        'De langwerpige bladeren hebben een grof gezaagde rand met duidelijke stekelige tanden.',
        'De glanzende eetbare kastanjes zitten met meerdere in een sterk gestekelde bolster.'
      ]),
      createTree('beuk', 'Beuk', 'Fagus sylvatica', 'European beech', 'noot', [
        'De ovale bladeren hebben een golvende rand en zijdeachtige haren langs de bladrand.',
        'De driehoekige beukennootjes zitten met twee in een napje dat met zachte stekels bezet is.'
      ], true),
      createTree('moseik', 'Moseik', 'Quercus cerris', 'Turkey oak', 'noot', [
        'De bladeren zijn diep en onregelmatig gelobd met spitse lobben.',
        'De eikels zitten in napjes met lange, teruggebogen schubben die een mosachtig uiterlijk geven.'
      ]),
      createTree('steeneik', 'Steeneik', 'Quercus ilex', 'Holm oak', 'noot', [
        'De leerachtige wintergroene bladeren zijn gaafrandig of stekelig getand en vaak witviltig van onder.',
        'De eikels zitten in ondiepe napjes met kleine schubben.'
      ]),
      createTree('hongaarse-eik', 'Hongaarse eik', 'Quercus frainetto', 'Hungarian oak', 'noot', [
        'De grote bladeren zijn diep gelobd met brede, afgeronde lobben.',
        'De eikels zitten in ondiepe napjes met dicht behaarde schubben.'
      ]),
      createTree('moeraseik', 'Moeraseik', 'Quercus palustris', 'Pin oak', 'noot', [
        'De bladeren zijn diep ingesneden met smalle, spitse lobben en U-vormige insnijdingen.',
        'Kleine ronde eikels zitten in ondiepe napjes en rijpen in het tweede jaar.'
      ]),
      createTree('amerikaanse-eik', 'Amerikaanse eik', 'Quercus rubra', 'Northern red oak', 'noot', [
        'De grote bladeren hebben spitse lobben met kleine borsteltjes aan de punten.',
        'De eikels zijn groot en zitten in ondiepe napjes met fijne schubben.'
      ]),
      createTree('kurkeik', 'Kurkeik', 'Quercus suber', 'Cork oak', 'noot', [
        'De dikke bast bestaat uit een uitzonderlijk dikke, sponsachtige kurklaag.',
        'De leerachtige bladeren zijn vaak getand en grijs behaard aan de onderzijde; de eikels zitten in napjes.'
      ]),
      createTree('wintereik', 'Wintereik', 'Quercus petraea', 'Sessile oak', 'noot', [
        'De bladeren hebben een wigvormige bladvoet en een lange bladsteel.',
        'De eikels staan meestal zonder steeltjes direct aan de twijg.'
      ], true),
      createTree('zomereik', 'Zomereik', 'Quercus robur', 'English oak', 'noot', [
        'De bladeren hebben een korte bladsteel, een oorvormige bladvoet en afgeronde lobben.',
        'De eikels hangen aan lange steeltjes, vaak met meerdere bijeen.'
      ], true),
      createTree('amerikaanse-tulpenboom', 'Amerikaanse tulpenboom', 'Liriodendron tulipifera', 'Tulip tree', 'samara', [
        'De bladeren hebben een opvallend vierkantig afgesneden top en vier brede lobben.',
        'Groengele, tulpvormige bloemen worden gevolgd door rechtopstaande kegels van gevleugelde nootjes.'
      ]),
      createTree('europese-judasboom', 'Europese judasboom', 'Cercis siliquastrum', 'Judas tree', 'zaad', [
        'De ronde, hartvormige bladeren hebben een gave rand en staan afwisselend aan de twijgen.',
        'Roze bloemen groeien in bundels direct op oudere takken en de stam; daarna ontstaan platte peulen.'
      ]),
      createTree('italiaanse-brem', 'Italiaanse brem', 'Spartium junceum', 'Spanish broom', 'zaad', [
        'De groene, vrijwel bladloze twijgen zijn rond en lijken op bremachtige stengels.',
        'Geurige gele vlinderbloemen staan in eindstandige trossen en vormen smalle peulen.'
      ]),
      createTree('amerikaanse-amberboom', 'Amerikaanse amberboom', 'Liquidambar styraciflua', 'American sweetgum', 'zaad', [
        'De handvormige bladeren hebben vijf tot zeven spitse lobben en kleuren fel in de herfst.',
        'De bolvormige, stekelige vruchtballen blijven vaak lang aan de takken hangen.'
      ]),
      createTree('gewone-magnolia', 'Gewone magnolia', 'Magnolia × soulangeana', 'Saucer magnolia', 'zaad', [
        'Grote tulpvormige bloemen in wit, roze of purper verschijnen vóór of tijdens het uitlopen van het blad.',
        'De langwerpige bladeren zijn gaafrandig; de samengestelde vrucht draagt opvallende rode zaden.'
      ]),
      createTree('chinese-liguster', 'Chinese liguster', 'Ligustrum sinense', 'Chinese privet', 'bes', [
        'De tegenoverstaande, leerachtige bladeren zijn groot, glanzend en gaafrandig.',
        'Witte bloemen staan in grote pluimen en worden gevolgd door blauwzwarte bessen.'
      ]),
      createTree('olijf', 'Olijf', 'Olea europaea', 'Olive', 'vrucht', [
        'De wintergroene, smalle bladeren zijn grijsgroen van boven en zilverig aan de onderzijde.',
        'De ovale steenvrucht verkleurt tijdens het rijpen van groen naar paarszwart.'
      ]),
      createTree('papiermoerbei', 'Papiermoerbei', 'Broussonetia papyrifera', 'Paper mulberry', 'bes', [
        'De ruwe bladeren variëren sterk in vorm en kunnen oningesneden of diep gelobd zijn.',
        'De vrouwelijke bloemen vormen ronde, oranjerode vruchtballen met talrijke kleine vruchtjes.'
      ]),
      createTree('gewone-vijg', 'Gewone vijg', 'Ficus carica', 'Common fig', 'vrucht', [
        'De grote, ruwe bladeren zijn handvormig met meestal drie tot vijf diepe lobben.',
        'De peervormige vijgen zijn holle bloeiwijzen met kleine bloemen aan de binnenzijde.'
      ]),
      createTree('witte-moerbei', 'Witte moerbei', 'Morus alba', 'White mulberry', 'bes', [
        'De bladeren kunnen op één boom oningesneden of diep gelobd zijn en hebben een getande rand.',
        'De samengestelde vruchtjes kleuren bij rijping wit, roze of donkerpaars.'
      ]),
      createTree('zwarte-moerbei', 'Zwarte moerbei', 'Morus nigra', 'Black mulberry', 'bes', [
        'De brede, ruwe bladeren zijn meestal oningesneden en hebben een grof gezaagde rand.',
        'De grote samengestelde vruchten kleuren donkerpaars tot zwart en hebben een zure, sappige smaak.'
      ]),
      createTree('cidergomboom', 'Cidergomboom', 'Eucalyptus gunnii', 'Cider gum', 'zaad', [
        'Jonge bomen hebben ronde, blauwgrijze bladeren; oudere bomen krijgen langere, sikkelvormige bladeren.',
        'Kleine houtige doosvruchten met klepjes blijven in groepjes aan de takken zitten.'
      ]),
      createTree('gewone-sering', 'Gewone sering', 'Syringa vulgaris', 'Common lilac', 'zaad', [
        'De tegenoverstaande bladeren zijn breed hartvormig en gaafrandig.',
        'Sterk geurende bloemen staan in grote pluimen; de droge doosvrucht bevat gevleugelde zaden.'
      ]),
      createTree('esdoornbladige-plataan', 'Esdoornbladige plataan', 'Platanus × hispanica', 'London plane', 'zaad', [
        'De grote handvormige bladeren hebben meestal drie tot vijf brede lobben.',
        'De bast schilfert in lichte en donkere platen af; ronde vruchtballen hangen vaak met twee of meer bijeen.'
      ]),
      createTree('oosterse-plataan', 'Oosterse plataan', 'Platanus orientalis', 'Oriental plane', 'zaad', [
        'De bladeren zijn diep ingesneden met vijf tot zeven smalle, spitse lobben.',
        'De ronde vruchtballen hangen meestal met drie tot zes aan een lange steel.'
      ])
    ]
  },
  {
    id: 'bomen-5',
    name: 'Bomen 5',
    species: [
      createTree('wegedoorn', 'Wegedoorn', 'Rhamnus cathartica', 'Common buckthorn', 'bes', [
        'De tegenoverstaande of kruisgewijs geplaatste bladeren hebben gebogen zijnerven en een gezaagde rand.',
        'De rijpe steenvruchten zijn zwart en staan vaak in groepjes bij de bladoksels.'
      ], true),
      createTree('hanendoorn', 'Hanendoorn', 'Crataegus crus-galli', 'Cockspur hawthorn', 'vrucht', [
        'De takken dragen lange, gebogen doorns die op hanensporen lijken.',
        'De glanzende, omgekeerd eironde bladeren kleuren rood in de herfst; rode vruchtjes blijven lang hangen.'
      ]),
      createTree('sporkehout', 'Sporkehout', 'Frangula alnus', 'Alder buckthorn', 'bes', [
        'De gaafrandige bladeren hebben gebogen zijnerven die naar de bladrand lopen.',
        'De kleine bessen verkleuren tijdens het rijpen van rood naar zwart en kunnen tegelijk verschillende kleuren tonen.'
      ], true),
      createTree('amerikaanse-krentenboom', 'Amerikaans krentenboompje', 'Amelanchier × lamarckii', 'Lamarck’s serviceberry', 'bes', [
        'Jonge bladeren zijn aan de onderzijde zacht behaard en ontvouwen vaak koperrood.',
        'Witte bloemen in losse trossen worden gevolgd door blauwzwarte, eetbare besvruchten.'
      ]),
      createTree('bastaard-hanenspoordoorn', 'Bastaardhanenspoordoorn', 'Crataegus × lavalleei', 'Lavallée’s hawthorn', 'vrucht', [
        'De leerachtige, glanzend groene bladeren blijven vaak lang aan de boom.',
        'Grote oranjerode vruchtjes met een lichte waslaag blijven tot in de winter hangen.'
      ]),
      createTree('eenstijlige-meidoorn', 'Eenstijlige meidoorn', 'Crataegus monogyna', 'Common hawthorn', 'vrucht', [
        'De bladeren zijn diep ingesneden in drie tot zeven smalle lobben.',
        'Witte bloemen hebben één stijl; de rode vrucht bevat meestal één pit.'
      ], true),
      createTree('tweestijlige-meidoorn', 'Tweestijlige meidoorn', 'Crataegus laevigata', 'Midland hawthorn', 'vrucht', [
        'De bladeren zijn minder diep ingesneden dan die van eenstijlige meidoorn.',
        'De witte of roze bloemen hebben meestal twee stijlen; de rode vrucht bevat doorgaans twee pitten.'
      ], true),
      createTree('koraalmeidoorn', 'Koraalmeidoorn', 'Crataegus pedicellata', 'Scarlet hawthorn', 'vrucht', [
        'De bladeren zijn breed eirond met een gezaagde rand en een bleke, behaarde onderzijde.',
        'Grote helderrode vruchten zitten aan opvallend lange steeltjes en blijven lang aan de struik.'
      ]),
      createTree('kweepeer', 'Kweepeer', 'Cydonia oblonga', 'Quince', 'vrucht', [
        'De ovale bladeren zijn gaafrandig en hebben een viltig grijze onderzijde.',
        'De grote, gele, sterk geurende vruchten zijn hard en vaak bedekt met dons.'
      ]),
      createTree('eetappel', 'Eetappel', 'Malus domestica', 'Domestic apple', 'vrucht', [
        'De eironde bladeren zijn fijn gezaagd en aan de onderzijde vaak zacht behaard.',
        'De eetbare appel is een pitvrucht met een klokhuis en vijf zaadkamers.'
      ]),
      createTree('wilde-appel', 'Wilde appel', 'Malus sylvestris', 'European crab apple', 'vrucht', [
        'De bladeren zijn vrijwel kaal en hebben een fijn gezaagde rand.',
        'De kleine, harde geelgroene appels zijn vaak rood aangelopen en smaken zuur.'
      ], true),
      createTree('japanse-sierappel', 'Japanse sierappel', 'Malus floribunda', 'Japanese flowering crabapple', 'vrucht', [
        'Roze bloemknoppen openen als witte tot lichtroze bloemen in dichte trossen.',
        'De kleine gele tot rode appeltjes blijven vaak na bladval aan de takken zitten.'
      ]),
      createTree('mispel', 'Mispel', 'Mespilus germanica', 'Medlar', 'vrucht', [
        'De grote bladeren zijn langwerpig, fijn gezaagd en aan de onderzijde behaard.',
        'De bruine vruchten hebben een open kelk met vijf blijvende kelkpunten en worden pas zacht na narijpen.'
      ]),
      createTree('glansmispel', 'Glansmispel', 'Photinia × fraseri', 'Fraser photinia', 'vrucht', [
        'De wintergroene, leerachtige bladeren zijn glanzend; jong blad is vaak opvallend rood.',
        'Kleine witte bloemen staan in pluimen en worden gevolgd door rode bessen.'
      ]),
      createTree('oranjebloesem', 'Oranjebloesem', 'Choisya ternata', 'Mexican orange blossom', 'zaad', [
        'De glanzende, aromatische bladeren bestaan uit drie gaafrandige deelblaadjes.',
        'Witte, geurende bloemen met vijf kroonbladen kunnen in voorjaar en nazomer verschijnen.'
      ]),
      createTree('zoete-kers', 'Zoete kers', 'Prunus avium', 'Sweet cherry', 'vrucht', [
        'De bladeren hebben twee of meer kleine rode klieren op de bladsteel.',
        'De ronde, meestal rode steenvruchten hangen aan lange stelen en bevatten één harde pit.'
      ], true),
      createTree('kerspruim', 'Kerspruim', 'Prunus cerasifera', 'Cherry plum', 'vrucht', [
        'De bladeren zijn elliptisch, fijn gezaagd en komen vaak vroeg in het voorjaar uit.',
        'De ronde steenvruchten zijn geel of rood en rijpen doorgaans vóór gewone pruimen.'
      ]),
      createTree('zure-kers', 'Zure kers', 'Prunus cerasus', 'Sour cherry', 'vrucht', [
        'De bladeren zijn kleiner en vaak glanzender dan die van zoete kers.',
        'De rode steenvruchten zijn zuur en staan aan kortere stelen, vaak in groepjes.'
      ]),
      createTree('abrikoos', 'Abrikoos', 'Prunus armeniaca', 'Apricot', 'vrucht', [
        'De ronde bladeren hebben een hartvormige voet en een lange bladsteel.',
        'De fluweelachtige oranje steenvrucht bevat één gladde, harde pit.'
      ]),
      createTree('pruim', 'Pruim', 'Prunus domestica', 'European plum', 'vrucht', [
        'De elliptische bladeren zijn fijn gezaagd en vaak aan de onderzijde zacht behaard.',
        'De ovale of ronde steenvruchten hebben vaak een blauwachtige waslaag en een afgeplatte pit.'
      ]),
      createTree('amandel', 'Amandel', 'Prunus dulcis', 'Almond', 'noot', [
        'De smalle, lancetvormige bladeren hebben een fijn gezaagde rand.',
        'De groene, viltige vruchtwand splijt bij rijping en onthult de harde schaal met de amandel.'
      ]),
      createTree('mirabel', 'Mirabel', 'Prunus domestica', 'Mirabelle plum', 'vrucht', [
        'De ovale, fijn gezaagde bladeren lijken op die van andere pruimen.',
        'De kleine, ronde steenvruchten zijn meestal goudgeel, soms rood gespikkeld, met één gladde pit.'
      ])
    ]
  },
  {
    id: 'bomen-6',
    name: 'Bomen 6',
    species: [
      createTree('laurierkers', 'Laurierkers', 'Prunus laurocerasus', 'Cherry laurel', 'vrucht', [
        'De grote, glanzende wintergroene bladeren zijn leerachtig met fijne tanden langs de rand.',
        'Witte bloemen staan in rechtopstaande trossen en worden gevolgd door zwarte steenvruchten.'
      ]),
      createTree('portugese-laurierkers', 'Portugese laurierkers', 'Prunus lusitanica', 'Portuguese laurel', 'vrucht', [
        'De wintergroene bladeren hebben rode bladstelen en een fijn gezaagde rand.',
        'Hangende trossen witte bloemen ontwikkelen zich tot kleine donkerpaarse steenvruchten.'
      ]),
      createTree('weichselboom', 'Weichselboom', 'Prunus mahaleb', 'Mahaleb cherry', 'vrucht', [
        'De kleine, ronde bladeren zijn glanzend en hebben een gekartelde rand.',
        'Sterk geurende witte bloemen vormen trossen; de rijpe steenvruchten zijn zwart.'
      ]),
      createTree('gewone-vogelkers', 'Gewone vogelkers', 'Prunus padus', 'Bird cherry', 'vrucht', [
        'De elliptische bladeren hebben aan de bladsteel twee kleine nectarklieren.',
        'Witte bloemen hangen in lange trossen en ontwikkelen zich tot kleine zwarte steenvruchten.'
      ], true),
      createTree('perzik', 'Perzik', 'Prunus persica', 'Peach', 'vrucht', [
        'De lange, smalle bladeren zijn fijn gezaagd en hebben vaak een roodachtige bladsteel.',
        'De fluweelachtige, ronde steenvrucht heeft sappig vruchtvlees en een diep gegroefde pit.'
      ]),
      createTree('japanse-sierkers', 'Japanse sierkers', 'Prunus serrulata', 'Japanese flowering cherry', 'vrucht', [
        'De bladeren zijn fijn dubbel gezaagd en hebben vaak twee klieren bovenaan de bladsteel.',
        'Enkele of gevulde roze bloemen verschijnen in groepjes; kleine steenvruchten zijn meestal donker.'
      ]),
      createTree('sleedoorn', 'Sleedoorn', 'Prunus spinosa', 'Blackthorn', 'vrucht', [
        'De doornige takken dragen kleine, elliptische bladeren met een fijn gezaagde rand.',
        'Witte bloemen verschijnen vóór de bladeren; de ronde blauwzwarte vruchten hebben een waslaag.'
      ], true),
      createTree('amerikaanse-vogelkers', 'Amerikaanse vogelkers', 'Prunus serotina', 'Black cherry', 'vrucht', [
        'De glanzende bladeren hebben aan de onderzijde kleine roodbruine klieren langs de hoofdnerf.',
        'Witte bloemen staan in lange trossen; de kleine glanzend zwarte steenvruchten rijpen in de zomer.'
      ]),
      createTree('sneeuwklokjesboom', 'Sneeuwklokjesboom', 'Halesia carolina', 'Carolina silverbell', 'zaad', [
        'De eironde bladeren zijn fijn gezaagd en behaard aan de onderzijde.',
        'Witte klokvormige bloemen hangen in trosjes; de droge vrucht heeft vier duidelijke vleugels.'
      ]),
      createTree('wilde-peer', 'Wilde peer', 'Pyrus pyraster', 'Wild pear', 'vrucht', [
        'De bladeren zijn glanzend, eirond en fijn gezaagd; de takken kunnen in doorns eindigen.',
        'De kleine, harde peervruchten zijn groenbruin en worden pas na narijpen zachter.'
      ], true),
      createTree('meelbes', 'Meelbes', 'Sorbus aria', 'Whitebeam', 'bes', [
        'De brede, elliptische bladeren hebben een opvallend witte, viltige onderzijde.',
        'Oranjerode tot rode besvruchten staan in dichte trossen en hebben een melige structuur.'
      ]),
      createTree('zweedse-lijsterbes', 'Zweedse lijsterbes', 'Sorbus intermedia', 'Swedish whitebeam', 'bes', [
        'De bladeren zijn gelobd, met een donzige witte onderzijde en een glanzende bovenzijde.',
        'Oranjerode vruchten staan in dichte trossen en blijven vaak tot laat in de herfst hangen.'
      ]),
      createTree('witte-abeel', 'Witte abeel', 'Populus alba', 'White poplar', 'zaad', [
        'De bladeren zijn aan de onderzijde dicht witviltig; jonge bladeren kunnen diep gelobd zijn.',
        'Hangende katjes vormen kleine zaden met witte pluisjes die door de wind worden verspreid.'
      ]),
      createTree('ratelpopulier', 'Ratelpopulier', 'Populus tremula', 'Aspen', 'zaad', [
        'De ronde bladeren hebben afgeplatte bladstelen waardoor ze al bij weinig wind trillen.',
        'Hangende katjes produceren kleine pluizige zaden; de jonge bast is glad en groenig.'
      ], true),
      createTree('zwarte-populier', 'Zwarte populier', 'Populus nigra', 'Black poplar', 'zaad', [
        'De driehoekige tot ruitvormige bladeren hebben een lang toegespitste top en een afgeplatte bladsteel.',
        'Katjes produceren pluizige zaden; oudere stammen krijgen diepe, donkere lengterichels.'
      ], true),
      createTree('amerikaanse-populier', 'Amerikaanse populier', 'Populus × canadensis', 'Canadian poplar', 'zaad', [
        'De driehoekige bladeren hebben een afgeplatte bladsteel en bewegen opvallend in de wind.',
        'De kruising varieert per kloon; blad, knop en twijg zijn nodig om haar van verwante populieren te onderscheiden.'
      ]),
      createTree('boswilg', 'Boswilg', 'Salix caprea', 'Goat willow', 'zaad', [
        'De brede bladeren zijn aan de onderzijde grijs viltig en hebben vaak een golvende rand.',
        'De zilverige wilgenkatjes verschijnen vóór het blad en kleuren later geel door de meeldraden.'
      ], true),
      createTree('berijpte-wilg', 'Berijpte wilg', 'Salix daphnoides', 'Violet willow', 'zaad', [
        'Jonge twijgen hebben vaak een blauwberijpte waslaag en kleuren later roodbruin.',
        'De smalle bladeren zijn aan de onderzijde blauwgroen; katjes verschijnen vroeg in het voorjaar.'
      ]),
      createTree('schietwilg', 'Schietwilg', 'Salix alba', 'White willow', 'zaad', [
        'De smalle lancetvormige bladeren zijn aan beide zijden zijdeachtig behaard en zilverig.',
        'De lange, hangende katjes ontwikkelen pluizige zaden die door de wind worden verspreid.'
      ], true),
      createTree('laurierwilg', 'Laurierwilg', 'Salix pentandra', 'Bay willow', 'zaad', [
        'De glanzende, donkergroene bladeren zijn breed lancetvormig en hebben een fijn gezaagde rand.',
        'De katjes verschijnen tegelijk met de bladeren; de gladde doosvruchten laten pluizige zaden vrij.'
      ], true),
      createTree('gladde-iep', 'Gladde iep', 'Ulmus minor', 'Field elm', 'samara', [
        'De bladeren zijn scheef aan de bladvoet en hebben een dubbel gezaagde rand.',
        'Ronde gevleugelde nootjes rijpen vroeg in het voorjaar en hebben het zaad dicht bij de inkeping.'
      ], true),
      createTree('ruwe-iep', 'Ruwe iep', 'Ulmus glabra', 'Wych elm', 'samara', [
        'De grote bladeren voelen ruw aan en hebben een opvallend ongelijke bladvoet.',
        'De brede gevleugelde nootjes dragen het zaad in het midden en rijpen vroeg in het voorjaar.'
      ], true),
      createTree('fladderiep', 'Fladderiep', 'Ulmus laevis', 'European white elm', 'samara', [
        'De bladeren hebben een scheve voet en een dubbel gezaagde rand; jonge twijgen zijn vaak behaard.',
        'De gevleugelde nootjes hebben lange, behaarde steeltjes en hangen in losse trosjes.'
      ], true),
      createTree('winterlinde', 'Winterlinde', 'Tilia cordata', 'Small-leaved lime', 'noot', [
        'De kleine hartvormige bladeren hebben roestbruine haarplukjes in de oksels van de nerven aan de onderzijde.',
        'De ronde vruchtjes zijn dunwandig en kunnen gemakkelijk worden gekneusd; ze hangen aan een gevleugeld schutblad.'
      ], true),
      createTree('hollandse-linde', 'Hollandse linde', 'Tilia × europaea', 'Common lime', 'noot', [
        'De hartvormige bladeren zijn groter dan die van winterlinde en hebben vaak lichte haarplukjes aan de bladvoet.',
        'De ronde, geribde vruchtjes hangen aan een lang, smal schutblad dat als vleugel dient.'
      ]),
      createTree('zomerlinde', 'Zomerlinde', 'Tilia platyphyllos', 'Large-leaved lime', 'noot', [
        'De grote hartvormige bladeren zijn aan de onderzijde behaard, vooral langs de nerven.',
        'De stevige, geribde vruchtjes hangen aan een lang schutblad en zijn moeilijk fijn te drukken.'
      ], true),
      createTree('zilverlinde', 'Zilverlinde', 'Tilia tomentosa', 'Silver lime', 'noot', [
        'De hartvormige bladeren hebben een dichte zilverwitte viltlaag aan de onderzijde.',
        'Bleekgele bloemen hangen in trossen aan een langwerpig schutblad; de ronde vruchtjes zijn behaard.'
      ]),
      createTree('anna-paulownaboom', 'Anna Paulownaboom', 'Paulownia tomentosa', 'Empress tree', 'zaad', [
        'De zeer grote, hartvormige bladeren zijn zacht behaard en kunnen aan jonge scheuten reusachtig worden.',
        'Paarse, trompetvormige bloemen verschijnen in pluimen; houtige doosvruchten bevatten veel kleine zaden.'
      ])
    ]
  }
];

export const additionalTreeSets = rawAdditionalTreeSets.map(set => ({
  ...set,
  species: set.species.map(tree => {
    const treeDetails = treeDetailsById[tree.id];
    if (!treeDetails) throw new Error(`Uitgebreide boomgegevens ontbreken voor ${tree.id}.`);
    if (treeDetails.latin !== tree.latin) {
      throw new Error(`Wetenschappelijke naam wijkt af voor ${tree.id}: ${tree.latin} / ${treeDetails.latin}.`);
    }
    return { ...tree, treeDetails };
  })
}));
