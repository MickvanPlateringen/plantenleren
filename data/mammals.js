const commonsPhoto = (file, creator, license) => ({
  file,
  source: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`,
  creator,
  license
});

export const zoogdieren1 = [
  {
    id: 'edelhert',
    name: 'Edelhert',
    latin: 'Cervus elaphus',
    size: '120-150 cm schofthoogte; bokken tot 250 kg',
    abundance: 'Plaatselijk algemeen in de Veluwe, Oost-Nederland en Zuid-Limburg',
    rarity: 'Geen zeldzame soort in Nederland',
    viewing: 'Vooral bij dageraad en schemering, het hele jaar',
    ecosystemRole: 'Grazer: houdt graslanden open en zorgt met vraat voor variatie in vegetatie',
    facts: [
      'De bronsttijd, rond september en oktober, is te horen aan het bulderen van bokken.',
      'Gewei is elk jaar nieuw en groeit onder een huidlaag die bast wordt genoemd.'
    ],
    story: 'Na lange afwezigheid keerde het edelhert terug uit kleine overgebleven populaties en herintroducties.',
    features: [
      'Het grootste hert in deze set: lange poten en een krachtige bouw.',
      'De zomervacht is vaak roodbruin; de wintervacht wordt grijzer.',
      'Volwassen mannetjes dragen een groot, vertakt gewei; vrouwtjes niet.'
    ],
    photos: [
      commonsPhoto('Cervus_elaphus_LC0367.jpg', 'Jörg Hempel', 'CC BY-SA 3.0 DE'),
      commonsPhoto('Cervus elaphus Luc Viatour 1.jpg', 'Lviatour', 'CC BY-SA 3.0'),
      commonsPhoto('Cervus_elaphus_(female).jpg', 'Michael Gäbler', 'CC BY 3.0'),
      commonsPhoto('014_Wild_Red_Deer_Switzerland_Photo_by_Giles_Laurent.jpg', 'Giles Laurent', 'CC BY-SA 4.0'),
      commonsPhoto('RedDeerStag.jpg', 'Mehmet Karatay; bewerkt door Massimo Catarinella', 'CC BY-SA 3.0')
    ]
  },
  {
    id: 'damhert',
    name: 'Damhert',
    latin: 'Dama dama',
    size: '80-110 cm schofthoogte; ongeveer 50-100 kg',
    abundance: 'Lokale populaties in parken, heide- en bosgebieden',
    rarity: 'Niet-wilde populaties zijn vooral plaatselijk; een echte vrijlevende status is beperkt',
    viewing: 'Graag in het vroege ochtend- en avondlicht',
    ecosystemRole: 'Grazer en browser; beïnvloedt kruiden, gras en jonge houtopslag',
    facts: [
      'Damherten kunnen een vacht met lichte vlekken hebben, maar ook bijna egaal bruin.',
      'Het schoffelvormige gewei van een bok helpt bij het onderscheiden van edelherten.'
    ],
    story: 'De soort werd in Europa al eeuwen geleden als parkdier gehouden.',
    features: [
      'Middelgroot hert; de vacht is in de zomer vaak geelbruin met lichte vlekken.',
      'Volwassen bokken hebben meestal een breed, schoffelvormig gewei.',
      'De lange staart heeft een donkere streep; de witte spiegel is zwart omrand.'
    ],
    photos: [
      commonsPhoto('Dama_dama_0001.JPG', 'H. Zell', 'CC BY-SA 3.0'),
      commonsPhoto('Fallow_Deer_in_the_German_wood.jpg', 'Michael Gäbler', 'CC BY 3.0'),
      commonsPhoto('Fallow_deer_-_5.jpg', 'Laura Wolf', 'CC BY 2.0'),
      commonsPhoto('Fallow_deer_in_field.jpg', 'Johann-Nikolaus Andreae', 'CC BY-SA 2.0')
    ]
  },
  {
    id: 'ree',
    name: 'Ree',
    latin: 'Capreolus capreolus',
    size: '65-75 cm schofthoogte; ongeveer 15-35 kg',
    abundance: 'In grote delen van Nederland algemeen tot plaatselijk veel',
    rarity: 'Niet zeldzaam',
    viewing: 'Meestal vroeg in de ochtend of laat in de middag',
    ecosystemRole: 'Browser en grazend zoogdier dat struiken, kruidlaag en bosverjonging beïnvloedt',
    facts: [
      'Tijdens de paring in zomer kan een geweiloze bok zich soms nog plotseling laten zien.',
      'De witte achterzijde, de spiegel, wordt bij alarm zichtbaar.'
    ],
    story: 'Reeën hebben zich na sterke achteruitgang in de twintigste eeuw uitstekend hersteld.',
    features: [
      'Het kleinste hert in deze set, met een fijne bouw en relatief grote oren.',
      'De staart is nauwelijks zichtbaar; de witte spiegel is vooral in de winter opvallend.',
      'Alleen mannetjes hebben een gewei, meestal met korte, rechte stangen.'
    ],
    photos: [
      commonsPhoto('Capreolus_capreolus_2_Jojo.jpg', 'Jojo (toeschrijving op bronpagina)', 'CC BY-SA 3.0'),
      commonsPhoto('Reh_EO5P1624-2.jpg', 'Frank Liebig', 'CC BY-SA 3.0 de'),
      commonsPhoto('Råbock_i_närbild.jpg', 'Tjustorparn', 'CC BY-SA 4.0'),
      commonsPhoto('Roe_deer_above_Hebden_Water_-_geograph.org.uk_-_299056.jpg', 'Phil Champion', 'CC BY-SA 2.0')
    ]
  },
  {
    id: 'wild-zwijn',
    name: 'Wild zwijn',
    latin: 'Sus scrofa',
    size: '75-100 cm schofthoogte; ongeveer 80-200 kg',
    abundance: 'Vaker en in grotere groepen in bosgebieden, vooral in Oost- en Zuid-Nederland',
    rarity: 'Niet zeldzaam, maar schuw en moeilijk te observeren',
    viewing: 'Vooral in de nacht en bij dageraad',
    ecosystemRole: 'Wroetend alleseter: mengt de bodem, verspreidt zaden en creëert open plekken',
    facts: [
      'Biggen hebben lichtgekleurde lengtestrepen die na enkele maanden vervagen.',
      'Een grote varkensgroep wordt een kloot genoemd.'
    ],
    story: 'Na een jarenlange afwezigheid heeft het wild zwijn zich opnieuw gevestigd, deels vanuit natuurgebieden in aangrenzende landen.',
    features: [
      'Stevig, laag lichaam met korte poten en een wigvormige kop.',
      'De lange snuit eindigt in een beweeglijke, platte neusschijf.',
      'Volwassen dieren hebben een borstelige vacht; biggen dragen lichte lengtestrepen.'
    ],
    photos: [
      commonsPhoto('Sus_scrofa_-Whipsnade_Zoo,_Bedfordshire,_England_-adult_female-8a.jpg', 'Spencer Wright', 'CC BY 2.0'),
      commonsPhoto('Sus_scrofa_piglet.jpg', 'Sander van der Wel', 'CC BY-SA 2.0'),
      commonsPhoto('Wild_Boar_Habbitat_2.jpg', 'Richard Bartz, Munich Makro Freak', 'CC BY-SA 2.5'),
      commonsPhoto('Metssea_emis_poegadega_maanteed_ületamas._Kõrvemaa,_2016._a._aprill..jpg', 'Sillerkiil', 'CC BY-SA 4.0')
    ]
  },
  {
    id: 'wolf',
    name: 'Wolf',
    latin: 'Canis lupus',
    size: '70-90 cm schofthoogte; ongeveer 25-45 kg',
    abundance: 'Slechts enkele territoria in Nederland',
    rarity: 'Zeldzaam en sterk beschermd',
    viewing: 'Zeldzame kans bij vroege ochtend, schemering of natte sporenvelden',
    ecosystemRole: 'Topexoot die populaties hoefdieren beïnvloedt en aasinsecten en roofvogels via kadavers ondersteunt',
    facts: [
      'Wolven leven in familiegroepen met een vaste sociale structuur.',
      'Een jachtrevier kan tientallen tot honderden vierkante kilometers omvatten.'
    ],
    story: 'De wolf keerde rond 2015 na ruim een eeuw afwezigheid terug als natuurlijk vestigend dier.',
    features: [
      'Grote, langbenige hondachtige met een brede kop en relatief kleine oren.',
      'De ruglijn is vrij recht; de volle staart hangt meestal omlaag.',
      'Vachtkleur varieert sterk en is op zichzelf geen betrouwbare soortaanwijzing.'
    ],
    photos: [
      commonsPhoto('Canis_lupus_Europe.jpg', 'Mikkel Houmøller', 'CC BY-SA 4.0'),
      commonsPhoto('Eurasian_wolf_2.jpg', 'Mas3cf', 'CC BY-SA 4.0'),
      commonsPhoto('Loups_communs_DSCF1607.jpg', 'Musicaline', 'CC BY-SA 4.0')
    ]
  },
  {
    id: 'vos',
    name: 'Vos',
    latin: 'Vulpes vulpes',
    size: '40-50 cm schofthoogte; ongeveer 5-10 kg',
    abundance: 'In heel Nederland algemeen',
    rarity: 'Niet zeldzaam',
    viewing: 'Met name in de schemering en in de nacht',
    ecosystemRole: 'Kleinschalige roofdier en zaadverspreider; houdt knaagdier- en konijnenpopulaties onder druk',
    facts: [
      'De staart gebruikt een vos als extra balans en om zich mee warm te houden.',
      'Vossen horen tot 45 meter ver met hun scherpe gehoor.'
    ],
    story: 'Door uitbreiding van steden en villages ziet men vossen steeds vaker in stedelijke tuinen.',
    features: [
      'Slanke bouw met een spitse snuit en grote, rechtopstaande oren.',
      'De lange, volle staart heeft vaak een lichte punt.',
      'De roodbruine kleur kan per seizoen en individu verschillen.'
    ],
    photos: [
      commonsPhoto('Vulpes_vulpes_laying_in_snow.jpg', 'Shiretoko-Shari Tourist Association', 'Attribution'),
      commonsPhoto('Red_Fox_Portrait.png', 'Chuck Homler, Focus On Wildlife', 'CC BY-SA 4.0'),
      commonsPhoto('Vulpes_vulpes_Mallnitz_01.jpg', 'Uoaei1', 'CC BY-SA 4.0')
    ]
  },
  {
    id: 'wilde-kat',
    name: 'Wilde kat',
    latin: 'Felis silvestris',
    size: 'Hoofd-romp ongeveer 45-75 cm; ongeveer 3-8 kg',
    abundance: 'Niet inheems in Nederland; de Europese soort komt voor in bossen en berggebieden',
    rarity: 'Zeldzaam in West-Europa',
    viewing: 'Hoofdzakelijk in de nacht en bij dageraad',
    ecosystemRole: 'Sluiproofdier dat kleine zoogdieren en vogels jaagt',
    facts: [
      'De zwarte staartpunt en de donkere staartbanden zijn belangrijke kenmerken.',
      'Een wilde kat is moeilijk te onderscheiden van verwilderde huiskatten.'
    ],
    story: 'Vroegere bosuitbreiding en bescherming hebben soorten op sommige plaatsen teruggebracht.',
    features: [
      'Forse, breed gebouwde kat met een dikke, relatief korte staart.',
      'De staart heeft brede donkere ringen en een stompe, zwarte punt.',
      'De rugstreep loopt meestal niet door tot aan de staartpunt.'
    ],
    photos: [
      commonsPhoto('Felis_silvestris_silvestris_Luc_Viatour.jpg', 'Lviatour', 'CC BY-SA 3.0'),
      commonsPhoto('Die_Wildkatze_in_der_Wildnis.jpg', 'Michael Gäbler', 'CC BY 3.0'),
      commonsPhoto('Felis_silvestris_silvestris.jpg', 'Michael Gäbler', 'CC BY 3.0')
    ]
  },
  {
    id: 'lynx',
    name: 'Lynx',
    latin: 'Lynx lynx',
    size: '80-130 cm lang; ongeveer 18-30 kg',
    abundance: 'Niet inheems in Nederland; enkele lokale herintroducties elders in Europa',
    rarity: 'Zeldzaam buiten grote bosgebieden',
    viewing: 'Meestal in de nacht of in de schemering',
    ecosystemRole: 'Grote roofdier die vooral reeën, herten en knaagdieren jaagt',
    facts: [
      'De zwarte oorpluimen helpen waarschijnlijk als gevoelige zintuigen.',
      'Breed behaarde poten werken als natuurlijke sneeuwschoenen.'
    ],
    story: 'De soort wordt actief heringevoerd in verschillende Europese gebergtes.',
    features: [
      'Grote kat met lange poten, opvallende bakkebaarden en vaak oorpluimen.',
      'De vacht kan gevlekt of vrijwel egaal zijn.',
      'De korte staart heeft een zwarte punt; de poten zijn groot en breed.'
    ],
    photos: [
      commonsPhoto('Lynx_lynx_-_05.jpg', 'Carlos Delgado', 'CC BY-SA 3.0'),
      commonsPhoto('Lynx_lynx-4.JPG', 'David Castor', 'Public domain'),
      commonsPhoto('Lynx_kitten.jpg', 'Bernard Landgraf', 'CC BY-SA 3.0')
    ]
  },
  {
    id: 'rosse-woelmuis',
    name: 'Rosse woelmuis',
    latin: 'Myodes glareolus',
    size: '9-13 cm kop-romp; ongeveer 15-35 g',
    abundance: 'In bos, struikgewas en heggen algemeen tot plaatselijk',
    rarity: 'Niet zeldzaam',
    viewing: 'Het hele jaar; vaker zichtbaar bij schemering',
    ecosystemRole: 'Grazer en zaadeter; voedsel voor roofdieren en een belangrijke zaadverspreider',
    facts: [
      'Ze bouwen nesten van mos en droog gras in struiken of holle plekken.',
      'Populaties kunnen sterk fluctueren tussen jaren.'
    ],
    story: 'Hoewel klein, is dit vaak een van de talrijkste kleine zoogdieren in bossen.',
    features: [
      'Kleine, gedrongen muis met een warme roodbruine rug en lichtere buik.',
      'De oren en ogen zijn relatief klein en kunnen deels in de vacht verdwijnen.',
      'De behaarde staart is duidelijk korter dan kop en romp samen.'
    ],
    photos: [
      commonsPhoto('Bank_vole_(Myodes_glareolus),_Forêt_de_Soignes,_Brussels_(34051325785).jpg', 'Frank Vassen', 'CC BY 2.0'),
      commonsPhoto('BankVole.jpg', 'Evan James Shymko', 'CC BY 3.0'),
      commonsPhoto('Rötelmaus-20200410-RM-113838.jpg', 'Ermell', 'CC BY-SA 4.0')
    ]
  },
  {
    id: 'gewone-bosspitsmuis',
    name: 'Gewone bosspitsmuis',
    latin: 'Sorex araneus',
    size: '6-8 cm kop-romp; ongeveer 6-12 g',
    abundance: 'Lokale populaties in bos, grasland en tuinen',
    rarity: 'Niet zeldzaam, maar moeilijk te spotten',
    viewing: 'Het hele jaar, ook overdag in korte actieve periodes',
    ecosystemRole: 'Actieve insectenetende soort die ongewervelden en larven vangt',
    facts: [
      'Een spitsmuis eet vrijwel continu en heeft een zeer hoog metabolisme.',
      'Spitsmuizen zijn geen knaagdieren: ze staan in een andere orde.'
    ],
    story: 'Hun snelle bewegingen worden pas duidelijk na het oppakken van een vangkooitje.',
    features: [
      'Spitsmuis met een spitse snuit, kleine ogen en korte poten.',
      'De vacht is vaak driekleurig: donkere rug, lichtere flanken en blekere buik.',
      'De staart is behaard en korter dan kop en romp samen.'
    ],
    photos: [
      commonsPhoto('Sorex-araneus.jpg', 'Soricida', 'CC BY-SA 3.0'),
      commonsPhoto('SorexAraneus_wwalas_01.JPG', 'WWalas', 'CC BY-SA 3.0')
    ]
  },
  {
    id: 'dwergspitsmuis',
    name: 'Dwergspitsmuis',
    latin: 'Sorex minutus',
    size: '4-6 cm kop-romp; ongeveer 2-6 g',
    abundance: 'Verspreid en plaatselijk in bos, heggen en grasland',
    rarity: 'Onopvallend en moeilijk te beoordelen; niet algemeen overvleugeld',
    viewing: 'Het hele jaar; meestal alleen via vangstonderzoek of restanten',
    ecosystemRole: 'Eet kleine spinnen, insectenlarven en andere ongewervelden',
    facts: [
      'Het hart van een kleine spitsmuis kan honderden keren per minuut slaan.',
      'De soort beklimt ook heide, gras en lage takken.'
    ],
    story: 'Door zijn formaat wordt hij vaak pas ontdekt in prooiresten van roofvogels of uilen.',
    features: [
      'Een van de kleinste zoogdieren van Nederland: zeer klein en fijn gebouwd.',
      'De spitse snuit en kleine ogen zijn kenmerkend voor spitsmuizen.',
      'De staart is relatief lang en duidelijk behaard.'
    ],
    photos: [
      commonsPhoto('Sorex_minutus.jpg', 'Polandeze', 'CC BY 2.0'),
      commonsPhoto('Sorex_minutus_-_Gustavo_Ciacco_-_145137571.jpg', 'Gustavo Ciacco', 'CC0')
    ]
  },
  {
    id: 'bosmuis',
    name: 'Bosmuis',
    latin: 'Apodemus sylvaticus',
    size: '8-12 cm kop-romp; ongeveer 15-25 g',
    abundance: 'Heel algemeen in bos, struikgewas, akkers en tuinen',
    rarity: 'Niet zeldzaam',
    viewing: 'Vooral in de nacht; voedersporen zijn ook overdag te vinden',
    ecosystemRole: 'Zaadeter en -verspreider die zelf voedsel is voor roofdieren',
    facts: [
      'Bosmuizen verzamelen zaden en verspreiden zo bomen en struiken.',
      'Ze klimmen goed, maar zoeken vooral hun voedsel op de grond.'
    ],
    story: 'Ondanks hun kleine formaat kunnen bosmuizen grote gebieden door klemmenroutes verkennen.',
    features: [
      'Slanke muis met opvallend grote ogen en oren.',
      'De bovenzijde is vaak geel- tot roodbruin; de buik is lichter.',
      'De staart is lang, vaak ongeveer even lang als of langer dan kop en romp.'
    ],
    photos: [
      commonsPhoto('Apodemus_sylvaticus_bosmuis.jpg', 'Rasbak', 'CC BY-SA 3.0'),
      commonsPhoto('Apodemus_sylvaticus_(Sardinia).jpg', 'Hans Hillewaert', 'CC BY-SA 3.0'),
      commonsPhoto('NeuenraderWald_Naturpark-Sauerland-Rothaargebirge_Waldmaus.jpg', 'Clemens Scheumann', 'CC BY-SA 3.0')
    ]
  },
  {
    id: 'huismuis',
    name: 'Huismuis',
    latin: 'Mus musculus',
    size: '7-10 cm kop-romp; ongeveer 12-25 g',
    abundance: 'Veelvoorkomend rond bebouwing en soms in de natuur',
    rarity: 'Niet zeldzaam',
    viewing: 'Vooral in de nacht en rond gebouwde omgeving',
    ecosystemRole: 'Eet zaden en restjes; wordt gegeten door katten, uilen en andere roofdieren',
    facts: [
      'Huismuizen communiceren met ultrasoon geluid.',
      'Hun sociale groepen kunnen door geursporen zeer snel hun omgeving in kaart brengen.'
    ],
    story: 'De huismuis volgde mensen al duizenden jaren naar gebouwen, opslagplaatsen en schepen.',
    features: [
      'Kleine, slanke muis; de vacht is meestal vrij egaal grijs- tot bruinachtig.',
      'De staart is vrijwel kaal, geschubd en ongeveer even lang als kop en romp.',
      'Oren en ogen zijn doorgaans minder opvallend groot dan bij een bosmuis.'
    ],
    photos: [
      commonsPhoto('Mus-musculus-in-nature.JPG', 'Araujojoan96', 'CC BY-SA 2.0'),
      commonsPhoto('Maus_außer_Haus.JPG', '4028mdk09', 'CC BY-SA 3.0'),
      commonsPhoto('Mouse_at_Schiphol_airport.jpg', 'Lajmmoore', 'CC BY-SA 4.0')
    ]
  },
  {
    id: 'dwergmuis',
    name: 'Dwergmuis',
    latin: 'Micromys minutus',
    size: '5-8 cm kop-romp; ongeveer 4-7 g',
    abundance: 'Plaatselijk in riet, hoge grassen en natte vegetatie',
    rarity: 'Onopvallend en plaatselijk zeldzaam',
    viewing: 'Vooral in de zomer en in dichte riet- en grasvegetatie',
    ecosystemRole: 'Eet zaden en kleine insecten en is voedsel voor vogels en kleine roofdieren',
    facts: [
      'De soort bouwt bolvormige nesten van geplukte grassprieten.',
      'Met de grijpstaart klimt hij moeiteloos tussen stengels.'
    ],
    story: 'Een nest hoog in het riet is vaak beter te vinden dan het piepkleine dier zelf.',
    features: [
      'Zeer klein en licht gebouwd, vaak warm geel- of oranjebruin van boven.',
      'De lange staart kan zich om grasstengels en riet vastgrijpen.',
      'Wordt vaak hoog in dichte vegetatie gezien, niet alleen op de grond.'
    ],
    photos: [
      commonsPhoto('Micromys_minutus_-_British_Wildlife_Centre.jpg', 'Charlie Marshall', 'CC BY 2.0'),
      commonsPhoto('Micromys_minutus_449438690.jpg', 'Adrien Cozannet', 'CC0')
    ]
  },
  {
    id: 'huisspitsmuis',
    name: 'Huisspitsmuis',
    latin: 'Crocidura russula',
    size: '6-9 cm kop-romp; ongeveer 9-14 g',
    abundance: 'Plaatselijk algemeen in Zuid-Nederland en rond bebouwing',
    rarity: 'Niet zeldzaam binnen zijn verspreidingsgebied',
    viewing: 'Het hele jaar; vooral in de nacht en in de schemering',
    ecosystemRole: 'Insecteneter die insectenlarven, spinnen en regenwormen vangt',
    facts: [
      'Huisspitsmuizen kunnen snelle, pruttelende geluiden maken.',
      'Ze brengen hun jongen soms in een rij achter elkaar, ieder aan het volgende dier.'
    ],
    story: 'Deze soort breidde vanuit Zuid-Europa en Zuid-Nederland de Nederlandse verspreiding geleidelijk uit.',
    features: [
      'Grijsbruine spitsmuis met oren die duidelijk buiten de vacht uitsteken.',
      'De staart heeft verspreide langere haren; de vacht is vaak minder contrastrijk dan bij Sorex-spitsmuizen.',
      'De tanden zijn wit; bij een levend dier zijn tandkleur en kleine tanddetails lastig te zien.'
    ],
    photos: [
      commonsPhoto('Crocidura_russula_(Huisspitsmuis).jpg', 'Rasbak', 'CC BY-SA 3.0'),
      commonsPhoto('Crocidura_russula_2601.jpg', 'Balles2601 (iNaturalist)', 'CC BY-SA 4.0'),
      commonsPhoto('Crocidura_russula_5660957.jpg', 'Carles Pastor', 'CC BY-SA 4.0')
    ]
  }
];

const directPhoto = (url, creator, license) => ({
  url,
  source: 'https://commons.wikimedia.org/',
  creator,
  license
});

export const zoogdieren2 = [
  {
    id: 'korenwolf',
    name: 'Korenwolf',
    latin: 'Cricetus cricetus',
    size: '20-30 cm kop-romp; ongeveer 200-500 g',
    abundance: 'Een kleine, kwetsbare populatie in Zuid-Limburg',
    rarity: 'Uiterst zeldzaam in Nederland en sterk bedreigd',
    viewing: 'Vooral in de schemering en nacht; overdag vooral in de zomer',
    ecosystemRole: 'Zaadeter en bodembewoner; vormt voedsel voor roofvogels en andere roofdieren',
    facts: ['De korenwolf slaat voedsel op in zijn ondergrondse burcht.', 'Bij dreiging kan hij zijn wangzakken opblazen en zich groter tonen.'],
    story: 'In Zuid-Limburg is de korenwolf met speciale fok- en uitzetprogramma’s voor uitsterven behoed.',
    features: ['Grote hamster met roodbruine rug, zwarte buik en lichte vlekken.', 'Korte staart en stevige bouw.', 'Graafpoten en wangzakken zijn kenmerkend.'],
    photos: [commonsPhoto('European hamster (Cricetus cricetus) Meidling.jpg', 'Charles J. Sharp', 'CC BY-SA 4.0')]
  },
  {
    id: 'veldmuis',
    name: 'Veldmuis',
    latin: 'Microtus arvalis',
    size: '9-12 cm kop-romp; ongeveer 20-40 g',
    abundance: 'Plaatselijk zeer algemeen in open grasland en akkers',
    rarity: 'Niet zeldzaam',
    viewing: 'Het hele jaar; vaker in de ochtend of schemering',
    ecosystemRole: 'Grazer die gras en kruiden eet en een belangrijk prooidier is',
    facts: ['Veldmuizen maken gangenstelsels onder grasmatten.', 'Populaties kunnen in sommige jaren sterk pieken.'],
    story: 'In intensivelijk grasland kan de soort ondanks zijn formaat veel schade aan wortels en grasvelden veroorzaken.',
    features: ['Gedrongen muis met kleine ogen en oren.', 'Ronde kop en korte, behaarde staart.', 'Vacht meestal geel- tot donkerbruin.'],
    photos: [directPhoto('https://upload.wikimedia.org/wikipedia/commons/1/10/Feldmaus_Microtus_arvalis.jpg', 'Wikimedia Commons', 'CC-licentie; zie bron')]
  },
  {
    id: 'bruine-rat',
    name: 'Bruine rat',
    latin: 'Rattus norvegicus',
    size: '20-30 cm kop-romp; ongeveer 200-500 g',
    abundance: 'Veelvoorkomend rond bebouwing, havens en rioolsystemen',
    rarity: 'Niet zeldzaam',
    viewing: 'Vooral in de schemering en in de nacht',
    ecosystemRole: 'Alleseter die voedselresten verwerkt en zelf prooi is voor roofdieren',
    facts: ['Bruine ratten kunnen goed zwemmen en duiken.', 'Ze leven vaak in complexere groepen dan hun verborgen gangen doen vermoeden.'],
    story: 'De soort reisde eeuwenlang via handel en scheepvaart over de wereld.',
    features: ['Robuuste rat met stompe snuit en kleine oren.', 'Staart lang, dun en vrijwel naakt.', 'Vacht bruingrijs tot donkerbruin.'],
    photos: [directPhoto('https://upload.wikimedia.org/wikipedia/commons/0/01/Rattus_norvegicus_1.jpg', 'Wikimedia Commons', 'CC-licentie; zie bron')]
  },
  {
    id: 'woelrat',
    name: 'Woelrat',
    latin: 'Arvicola amphibius',
    size: '13-22 cm kop-romp; ongeveer 150-300 g',
    abundance: 'Plaatselijk algemeen langs slootkanten en moerasgebieden',
    rarity: 'Niet zeldzaam',
    viewing: 'Het hele jaar; vaak bij water in de ochtend of avond',
    ecosystemRole: 'Grazer en graver die oevers beïnvloedt en als prooidier dient',
    facts: ['Woelratten kunnen uitstekend zwemmen.', 'Ze houden gangen en holen aan oevers en in oeverwallen.'],
    story: 'Ze kunnen korte waterwegen snel benutten, waardoor ze soms ver van hun nest worden waargenomen.',
    features: ['Grootter dan veldmuis met korte oren die nauwelijks uit de vacht steken.', 'Zwart- tot bruingrijze vacht en korte, behaarde staart.', 'Spitse kop en krachtige voorpoten.'],
    photos: [directPhoto('https://upload.wikimedia.org/wikipedia/commons/4/4c/Arvicola_amphibius.jpg', 'Wikimedia Commons', 'CC-licentie; zie bron')]
  },
  {
    id: 'muskusrat',
    name: 'Muskusrat',
    latin: 'Ondatra zibethicus',
    size: '25-40 cm kop-romp; ongeveer 0,7-2 kg',
    abundance: 'Plaatselijk algemeen langs rustige wateren',
    rarity: 'Niet zeldzaam; in Nederland doelwit van bestrijding',
    viewing: 'Het hele jaar; vaak bij de oevers in de schemering',
    ecosystemRole: 'Herbivoor die waterplanten eet en oevers ondergraven kan',
    facts: ['De lange staart is zijdelings afgeplat.', 'Muskusratten bouwen nesten van waterplanten of leven in holen.'],
    story: 'Deze Noord-Amerikaanse soort werd in Europa geïntroduceerd en is in Nederland een invasieve soort.',
    features: ['Groot, gedrongen zwemzoogdier met kleine ogen en oren.', 'Donkerbruin waterafstotende vacht.', 'Bekend aan rimpeling en gangen langs oevers.'],
    photos: [directPhoto('https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Foto_zwemmende_muskusrat_Rob_Wirtz.jpg/1920px-Foto_zwemmende_muskusrat_Rob_Wirtz.jpg', 'Rob Wirtz', 'CC-licentie; zie bron')]
  },
  {
    id: 'egel',
    name: 'Egel',
    latin: 'Erinaceus europaeus',
    size: '20-30 cm lang; ongeveer 0,7-1,2 kg',
    abundance: 'Algemeen in tuinen, parken en weilandranden',
    rarity: 'Niet zeldzaam, maar achteruitgaand',
    viewing: 'Vooral in de nacht van voorjaar tot herfst',
    ecosystemRole: 'Insecteneter die slakken, rupsen en wormen eet',
    facts: ['Egels gaan in de winter in winterslaap.', 'Ze kunnen stekels opzetten en snel door struweel bewegen.'],
    story: 'Steeds meer tuinen worden met egelsluisjes met elkaar verbonden.',
    features: ['Donkere gezichtsvacht met korte snuit.', 'Rug bedekt met stekels.', 'Rond, laag lichaam dat zich tot een bol oprolt.'],
    photos: [directPhoto('https://upload.wikimedia.org/wikipedia/commons/c/c5/European_or_common_hedgehog_%28Erinaceus_europaeus%29.jpg', 'Wikimedia Commons', 'CC-licentie; zie bron')]
  },
  {
    id: 'mol',
    name: 'Mol',
    latin: 'Talpa europaea',
    size: '11-16 cm kop-romp; ongeveer 70-130 g',
    abundance: 'Algemeen in vruchtbare, losse bodems',
    rarity: 'Niet zeldzaam',
    viewing: 'Bijna nooit boven; activiteiten aan molshopen',
    ecosystemRole: 'Graver die bodem omwoelt en met regenwormen en larven voedt',
    facts: ['Een mol heeft brede, naar buiten gerichte graafpoten.', 'Molshopen zijn uitgeworpen grond, geen nesthokjes.'],
    story: 'De mol leeft vrijwel volledig onder de grond, maar laat zijn aanwezigheid overal zien.',
    features: ['Gedrongen lichaam met fluwelige, donkergrijze vacht.', 'Puntige snuit en kleine ogen die door de vacht verdwijnen.', 'Korte, vrijwel zichtloze staart.'],
    photos: [commonsPhoto('Talpa europaea MHNT.jpg', 'Didier Descouens', 'CC BY-SA 4.0')]
  },
  {
    id: 'haas',
    name: 'Haas',
    latin: 'Lepus europaeus',
    size: '50-70 cm lang; ongeveer 3-5 kg',
    abundance: 'Algemeen in open landbouwland, ook plaatselijk afnemend',
    rarity: 'Niet zeldzame soort, maar in aantal achteruit',
    viewing: 'Met name bij dageraad en schemering',
    ecosystemRole: 'Herbivoor die vegetatie kort houdt en zelf prooi is voor roofdieren',
    facts: ['Jonge hazen worden al buiten geboren en hebben direct een vacht.', 'Hazen kunnen sprinten tot meer dan 60 km/u.'],
    story: 'Het boksen van hazen in het voorjaar is vooral een uitdrukking van socialiteit en territoriumgedrag.',
    features: ['Lang, scherp gezicht met lange oren.', 'Lange sterke achterpoten en korte staart.', 'Bruingrijze rug en vaak witte onderzijde.'],
    photos: [commonsPhoto('European hare (Lepus europaeus) Marken 2.jpg', 'Charles J. Sharp', 'CC BY-SA 4.0')]
  },
  {
    id: 'konijn',
    name: 'Konijn',
    latin: 'Oryctolagus cuniculus',
    size: '35-50 cm lang; ongeveer 1-2,5 kg',
    abundance: 'Algemeen in duinen, heide en graslanden',
    rarity: 'Niet zeldzaam',
    viewing: 'Vooral bij dageraad en in de schemering',
    ecosystemRole: 'Grazer die korte vegetatie creëert en holen maakt die ook andere soorten gebruiken',
    facts: ['Konijnen leven in uitgebreide burenstelsels.', 'De soort produceert twee soorten uitwerpselen, waarvan er één opnieuw wordt gegeten.'],
    story: 'Het Europese konijn wordt al duizenden jaren door mensen gehouden en meegenomen.',
    photos: [commonsPhoto('Oryctolagus cuniculus Tasmania 2.jpg', 'JJ Harrison', 'CC BY-SA 3.0')],
    features: ['Kortere oren dan een haas; kleine ronde staart met witte onderzijde.', 'Meestal gedrongen en lager op de poten dan een haas.', 'Duinpopulaties zijn vaak bruingrijs.']
  },
  {
    id: 'eekhoorn',
    name: 'Eekhoorn',
    latin: 'Sciurus vulgaris',
    size: '20-25 cm kop-romp; staart ongeveer even lang',
    abundance: 'Algemeen in beboste gebieden en stedelijke parken',
    rarity: 'Niet zeldzaam',
    viewing: 'Overdag, vooral in de ochtend en middag',
    ecosystemRole: 'Verspreider van noten en eikels die vaak als voedselschatten worden begraven',
    facts: ['Eekhoorns bouwen dikke blaren of nestballen in bomen.', 'De lange staart helpt bij balans en isolatie.'],
    story: 'Door bomen met noten of zaden over te houden helpt de eekhoorn de bosverjonging.',
    features: ['Rode tot donkergrijze vacht met grote, pluimige staart.', 'Ophogen oorpluimen in de winter.', 'Witte buik en lange poten.'],
    photos: [commonsPhoto('Squirrel posing.jpg', 'Peter Trimming', 'CC BY 2.0')]
  },
  {
    id: 'gewone-grootoorvleermuis',
    name: 'Gewone grootoorvleermuis',
    latin: 'Plecotus auritus',
    size: '4-5 cm lang; vleugelspanwijdte circa 24-28 cm',
    abundance: 'Verspreid en plaatselijk in bossen, tuinen en oude gebouwen',
    rarity: 'Zeldzaam en teruglopend',
    viewing: 'Na zonsondergang rond bomen, bomenrijen en gebouwen',
    ecosystemRole: 'Insectenjager die muggen, motten en andere nachtvlinders vangt',
    facts: ['De oren zijn bijna net zo lang als het lichaam.', 'Bij rust worden de lange oren naar achteren gevouwen.'],
    story: 'Het dier heeft sterke plekken nodig: oude bomen en zomerverblijven met een rustige toegang.',
    features: ['Zeer lange, brede oren met donkere mondvormige randen.', 'Rug bruinachtig en buik lichtgrijs.', 'Bij rust lijkt de staart in een vlieghuid te liggen.'],
    photos: [directPhoto('https://upload.wikimedia.org/wikipedia/commons/4/4e/Plecotus_auritus_2013-2_%28cropped%29.jpg', 'Wikimedia Commons', 'CC-licentie; zie bron')]
  },
  {
    id: 'gewone-dwergvleermuis',
    name: 'Gewone dwergvleermuis',
    latin: 'Pipistrellus pipistrellus',
    size: '3-5 cm lang; vleugelspanwijdte circa 19-23 cm',
    abundance: 'Een van de meest algemene vleermuizen rond bebouwing',
    rarity: 'Niet zeldzaam',
    viewing: 'Al vroeg na zonsondergang boven open plekken',
    ecosystemRole: 'Vangt kleine muggen, vliegjes en motten',
    facts: ['Dit is een van de kleinste vleermuizen van Nederland.', 'Dwergvleermuizen kunnen vanuit spleten direct omhoog vliegen.'],
    story: 'Ze gebruiken gevelspleten, spouwmuren en vogelhuisjes als zomerverblijf.',
    features: ['Klein en vlug vliegend met een vrij korte snuit.', 'Vacht vaak rood- tot donkerbruin.', 'De zwarte vleugels zijn smal en puntig.'],
    photos: [directPhoto('https://upload.wikimedia.org/wikipedia/commons/1/19/Pipistrellus_pipistrellus_lateral.jpg', 'Wikimedia Commons', 'CC-licentie; zie bron')]
  },
  {
    id: 'watervleermuis',
    name: 'Watervleermuis',
    latin: 'Myotis daubentonii',
    size: '4-5 cm lang; vleugelspanwijdte circa 24-27 cm',
    abundance: 'Plaatselijk algemeen langs sloten, rivieren en meren',
    rarity: 'Niet zeldzaam',
    viewing: 'Kort na zonsondergang laag boven water',
    ecosystemRole: 'Vangt muggen, muggengels en kleine insecten boven water',
    facts: ['De soort scheert met grote voeten over het water om prooi te grijpen.', 'Ze slapen vaak in bomen, holtes of onder bruggen.'],
    story: 'Een rustige waterlijn met laaghangende takken is een favoriete jacht- en vliegroute.',
    features: ['Dichte, lichtgrijze buikvacht en donkerbruin boven.', 'Grote poten met brede, opvallende voetharen.', 'Vliegt laag en meestal recht over water.'],
    photos: [directPhoto('https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Myotis_daubentoni01.jpg/1920px-Myotis_daubentoni01.jpg', 'Wikimedia Commons', 'CC-licentie; zie bron')]
  },
  {
    id: 'rosse-vleermuis',
    name: 'Rosse vleermuis',
    latin: 'Nyctalus noctula',
    size: '6-8 cm lang; vleugelspanwijdte circa 32-40 cm',
    abundance: 'Plaatselijk algemeen in bossen, parken en rond grote bomen',
    rarity: 'Niet zeldzaam',
    viewing: 'Al vroeg in de schemering, hoog boven open plekken',
    ecosystemRole: 'Vangt grotere vliegende insecten, vooral kevers en motten',
    facts: ['De soort kan lange afstanden migreren.', 'Rosse vleermuizen kunnen snelle, vrije zigzagvluchten maken.'],
    story: 'De vleermuizen gebruiken oude bomen, holtes en soms gebouwen als verblijf.',
    features: ['Relatief grote vleermuis met brede vleugels.', 'Rood- tot goudbruine vacht.', 'Vliegt vaak hoog en rechtlijnig.'],
    photos: [directPhoto('https://upload.wikimedia.org/wikipedia/commons/b/b0/Nyctalus_noctula.jpg', 'Wikimedia Commons', 'CC-licentie; zie bron')]
  },
  {
    id: 'laatvlieger',
    name: 'Laatvlieger',
    latin: 'Eptesicus serotinus',
    size: '6-8 cm lang; vleugelspanwijdte circa 32-38 cm',
    abundance: 'Plaatselijk algemeen in Zuid- en Midden-Nederland',
    rarity: 'Niet zeldzaam maar lokaal kwetsbaar',
    viewing: 'Kort na zonsondergang, vooral boven weilanden en bosranden',
    ecosystemRole: 'Vangt grote vliegende insecten zoals kevers en vlinders',
    facts: ['De laatvlieger jaagt vaak hoog boven weilanden.', 'Hij heeft relatief brede vleugels en beweegt traag langs een route.'],
    story: 'Oude gebouwen en dakspouwen zijn belangrijke verblijfplaatsen.',
    features: ['Grote vleermuis met brede vleugels.', 'Donkerbruine rug en iets lichtere buik.', 'Korte ronde oren en een krachtige snuit.'],
    photos: [directPhoto('https://upload.wikimedia.org/wikipedia/commons/8/81/Eptesicus_serotinus.jpg', 'Wikimedia Commons', 'CC-licentie; zie bron')]
  },
  {
    id: 'meervleermuis',
    name: 'Meervleermuis',
    latin: 'Myotis dasycneme',
    size: '6-7 cm lang; vleugelspanwijdte circa 35-40 cm',
    abundance: 'Zeldzaam en sterk gebonden aan grote wateren',
    rarity: 'Zeldzaam en beschermd',
    viewing: 'Meestal na zonsondergang boven grote rivieren en meren',
    ecosystemRole: 'Jaagt op muggen en insecten boven open water',
    facts: ['De soort vliegt relatief laag over grote wateroppervlakken.', 'Waterdeken en rustige oevers zijn essentieel.'],
    story: 'De meervleermuis is een van de zeldzamere en meer bekende watergebonden vleermuizen.',
    features: ['Grote, zware vleermuis met breder lichaam dan een watervleermuis.', 'Bovenkant donker tot bruin, buik iets lichter.', 'Vleugels breed en vliegroutine laag boven water.'],
    photos: [directPhoto('https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Myotis_dasycneme.jpg/1920px-Myotis_dasycneme.jpg', 'Wikimedia Commons', 'CC-licentie; zie bron')]
  },
  {
    id: 'das',
    name: 'Das',
    latin: 'Meles meles',
    size: '70-90 cm lang; ongeveer 10-15 kg',
    abundance: 'Wijdverspreid maar onopvallend',
    rarity: 'Niet zeldzaam',
    viewing: 'Alleen in de nacht bij rustige bosranden en weilanden',
    ecosystemRole: 'Alleseter die regenwormen graaft en knaagdieren eet',
    facts: ['Dassen leven in complexere nesten in extensieve burchten.', 'Een das kent vaste looproutes en markeert met geur.'],
    story: 'Dasburchten kunnen meerdere generaties lang gebruikt worden.',
    features: ['Gedrongen lichaam met korte poten.', 'Wit gezicht met twee brede zwarte strepen.', 'Zilvergrijze rug en zwarte buik en poten.'],
    photos: [commonsPhoto('European badger (Meles meles taxus) Drenthe 2.jpg', 'Charles J. Sharp', 'CC BY-SA 4.0')]
  },
  {
    id: 'wasbeer',
    name: 'Wasbeer',
    latin: 'Procyon lotor',
    size: '40-70 cm kop-romp; ongeveer 4-9 kg',
    abundance: 'In Nederland nog plaatselijk, vooral in Limburg',
    rarity: 'Niet zeldzaam als invasieve soort',
    viewing: 'Voornamelijk in de nacht rond bos, water en bebouwing',
    ecosystemRole: 'Alleseter die nestvogels, insecten, fruit en afval gebruikt',
    facts: ['Wasberen kunnen heel nauwkeurig voelen met hun voorpoten.', 'Ze kunnen gebouwen, bomen en openingen goed gebruiken als verblijf.'],
    story: 'De soort kwam oorspronkelijk uit Noord-Amerika en breidt zich vanuit Duitsland uit.',
    features: ['Zwart masker rond de ogen.', 'Ringvormige staart en grijze rugvacht.', 'Gedrongen, korte poten met gevoelige voorpoten.'],
    photos: [directPhoto('https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Raccoon_in_Central_Park_%2835264%29.jpg/1920px-Raccoon_in_Central_Park_%2835264%29.jpg', 'Wikimedia Commons', 'CC-licentie; zie bron')]
  },
  {
    id: 'wasbeerhond',
    name: 'Wasbeerhond',
    latin: 'Nyctereutes procyonoides',
    size: '50-70 cm kop-romp; ongeveer 4-10 kg',
    abundance: 'Locaal in Oost- en Noord-Nederland',
    rarity: 'Zeldzaam maar uitbreidend',
    viewing: 'Vooral in de nacht en rond vochtig laagland',
    ecosystemRole: 'Alleseter die insecten, amfibieën, fruit en aas eet',
    facts: ['Wasbeerhonden kunnen in winterslaap-achtige periodes aan voedseltekort voldoen.', 'Ze lijken op een kleine vos met een bredere snuit.'],
    story: 'De soort is uit Azië afkomstig en koloniseert Europa sterk.',
    features: ['Korte poten, brede snuit en donkere vacht rond het gezicht.', 'Roest- tot grijsbruine borstelsvacht.', 'De staart is korter en minder pluimig dan die van een vos.'],
    photos: [directPhoto('https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/%D0%95%D0%BD%D0%BE%D1%82%D0%BE%D0%B2%D0%B8%D0%B4%D0%BD%D0%B0%D1%8F_%D1%81%D0%BE%D0%B1%D0%B0%D0%BA%D0%B0_%D0%93%D1%80%D0%BE%D0%B4%D0%BD%D0%BE_%28cropped_2%29.jpg/1920px-%D0%95%D0%BD%D0%BE%D1%82%D0%BE%D0%B2%D0%B8%D0%B4%D0%BD%D0%B0%D1%8F_%D1%81%D0%BE%D0%B1%D0%B0%D0%BA%D0%B0_%D0%93%D1%80%D0%BE%D0%B4%D0%BD%D0%BE_%28cropped_2%29.jpg', 'Wikimedia Commons', 'CC-licentie; zie bron')]
  },
  {
    id: 'amerikaanse-nerts',
    name: 'Amerikaanse nerts',
    latin: 'Neogale vison',
    size: '35-45 cm kop-romp; ongeveer 0,5-1,5 kg',
    abundance: 'Plaatselijk langs rivieren en oevers',
    rarity: 'Niet zeldzaam als invasieve soort',
    viewing: 'Vooral bij dageraad en in de nacht langs water',
    ecosystemRole: 'Vis- en vogelroofdier dat wateroevers intensief jaagt',
    facts: ['Amerikaanse nertsen zijn goede zwemmers.', 'Ze eten vis, kikkers, vogels en kleine zoogdieren.'],
    story: 'De soort ontsnapte uit pelsfarmen en heeft de inheemse Europese populatie zwaar beïnvloed.',
    features: ['Lang, slank lichaam met korte poten.', 'Donkerbruine, glanzende vacht en wit soms onder de kin.', 'Ogen en oren klein, staart halflang en behaard.'],
    photos: [directPhoto('https://upload.wikimedia.org/wikipedia/commons/a/a0/American_Mink.jpg', 'Wikimedia Commons', 'CC-licentie; zie bron')]
  },
  {
    id: 'hermelijn',
    name: 'Hermelijn',
    latin: 'Mustela erminea',
    size: '17-32 cm kop-romp; ongeveer 150-350 g',
    abundance: 'Zeldzaam en plaatselijk in ruige, buitengebieden',
    rarity: 'Zeldzaam',
    viewing: 'Het hele jaar; vooral bij dageraad en schemering',
    ecosystemRole: 'Behendige roofdier dat muizen, woelmuizen en jonge vogels jaagt',
    facts: ['In de winter kan de rug bijna geheel wit worden, met een zwarte staartpunt.', 'De soort gebruikt gaten en looproutes van kleine knaagdieren.'],
    story: 'Het witte winterbont was vroeger al eeuwenlang een statusmateriaal in Europa.',
    features: ['Zeer slank, lang lichaam met korte poten.', 'Bruin rugvacht en lichte buik in zomer.', 'Zwarte staartpunt blijft ook in de winter zichtbaar.'],
    photos: [commonsPhoto('035 Stoat in winter coat in Parc naturel régional Jura vaudois Photo by Giles Laurent.jpg', 'Giles Laurent', 'CC BY-SA 4.0')]
  },
  {
    id: 'boommarter',
    name: 'Boommarter',
    latin: 'Martes martes',
    size: '45-58 cm kop-romp; ongeveer 0,8-1,8 kg',
    abundance: 'Plaatselijk in grote bossen en oude parken',
    rarity: 'Zeldzaam, maar plaatselijk stabiel',
    viewing: 'Vooral in de nacht en bij dageraad',
    ecosystemRole: 'Climroofdier dat knaagdieren, vogels en noten gebruikt',
    facts: ['Boommarters kunnen in bomen snel en nauwkeurig klimmen.', 'Het gele keelvlekje is vaak smaller dan dat van een steenmarter.'],
    story: 'Oude bomen met holtes zijn belangrijk voor verblijf en jongen.',
    features: ['Slank en langgesteeld martertype.', 'Bruine vacht met gele tot oranje borstvlek.', 'Grote, ronde oren en lange staart.'],
    photos: [directPhoto('https://upload.wikimedia.org/wikipedia/commons/c/ce/Martes_martes_crop_%28cropped%29.jpg', 'Wikimedia Commons', 'CC-licentie; zie bron')]
  },
  {
    id: 'steenmarter',
    name: 'Steenmarter',
    latin: 'Martes foina',
    size: '40-54 cm kop-romp; ongeveer 1-2 kg',
    abundance: 'Algemeen rond bebouwde en rustige stedelijke gebieden',
    rarity: 'Niet zeldzaam',
    viewing: 'Vooral in de nacht en in de schemering',
    ecosystemRole: 'Alleseter en roofdier dat vogels, muizen, fruit en restjes gebruikt',
    facts: ['Steenmarter maakt bij voorkeur verblijf in droge gebouwen en dakruimtes.', 'Het witgekleurde borstveld kan in stukken of tot op de voorpoten doorlopen.'],
    story: 'De soort heeft zich goed aangepast aan de mens, soms met geluid en schade aan motorruimte of dakruimte als gevolg.',
    features: ['Slank marterlichaam met lange staart.', 'Grijsbruine vacht en vaak witte borstvlek die aan de poten doorloopt.', 'Rond gezicht met donkere ogen en oren.'],
    photos: [directPhoto('https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Martes_foina_kuna.jpg/1920px-Martes_foina_kuna.jpg', 'Wikimedia Commons', 'CC-licentie; zie bron')]
  },
  {
    id: 'wezel',
    name: 'Wezel',
    latin: 'Mustela nivalis',
    size: '11-26 cm kop-romp; ongeveer 50-250 g',
    abundance: 'Plaatselijk in grasland, akkers en bosranden',
    rarity: 'Zeldzaam en moeilijk te tellen',
    viewing: 'Het hele jaar; vooral bij dageraad en overdag in korte jachtperiodes',
    ecosystemRole: 'Actieve roofdier dat kleine knaagdieren achter hun holingang jaagt',
    facts: ['De wezel is het kleinste roofdier van Nederland.', 'Ze kunnen bewegen in gangen die veel groter lijken dan hun eigen postuur.'],
    story: 'Hun kleine formaat maakt ze uitermate geschikt om muizen en woelmuizen in hun tunnels te volgen.',
    features: ['Klein, zeer lang en dun met korte poten.', 'Bruine rug en witte of lichtgele buik.', 'Staart vrijwel zonder duidelijke zwarte punt.'],
    photos: [commonsPhoto('Mustela nivalis MHNT.ZOO.2010.11.236.19.jpg', 'Roger Culos', 'CC BY-SA 4.0')]
  },
  {
    id: 'bunzing',
    name: 'Bunzing',
    latin: 'Mustela putorius',
    size: '35-50 cm kop-romp; ongeveer 0,7-1,7 kg',
    abundance: 'Plaatselijk in Oost-Nederland en langs natte bossen',
    rarity: 'Zeldzaam en verspreid',
    viewing: 'In de nacht en bij schemering',
    ecosystemRole: 'Alleseter die konijnen, knaagdieren, amfibieën en eieren vangt',
    facts: ['Bunzings kunnen agressief ruiken als ze bedreigd worden.', 'Ze kunnen een tijdelijke winterverblijven in oude holen innemen.'],
    story: 'De bunzing is verwant aan de huiskat en de tamme fret.',
    features: ['Lang lichaam met korte poten en breed, plat gezicht.', 'Donkerbruin tot zwart met licht masker rond de ogen.', 'Dikke, ruige vacht en korte, behaarde staart.'],
    photos: [directPhoto('https://upload.wikimedia.org/wikipedia/commons/2/2e/Mustela_putorius_01-cropped.jpg', 'Wikimedia Commons', 'CC-licentie; zie bron')]
  }
];

export const zoogdieren3 = [
  {
    id: 'otter',
    name: 'Otter',
    latin: 'Lutra lutra',
    size: '55-95 cm kop-romp; ongeveer 5-12 kg',
    abundance: 'Verspreid langs water in Nederland, met een zwaartepunt in het noorden',
    rarity: 'Zeldzaam, maar de populatie herstelt geleidelijk',
    viewing: 'Vooral in de schemering en nacht; zoek liever naar sporen langs oevers',
    ecosystemRole: 'Viseter en toppredator in zoetwaterecosystemen',
    facts: ['Otters hebben zwemvliezen en kunnen hun neusgaten onder water sluiten.', 'Ze leggen vaak vaste routes langs oevers af en markeren die met geursporen.'],
    story: 'Na lokaal uitsterven werd de otter vanaf 2002 opnieuw uitgezet in Nederland.',
    features: ['Gestroomlijnd lichaam met korte poten en een lange, dikke staart.', 'Bruine vacht met een lichtere keel en kin.', 'Voeten met zwemvliezen en duidelijke snorharen.'],
    photos: [commonsPhoto('European otter 02.jpg', 'Alexander Leisser', 'CC BY-SA 4.0')]
  },
  {
    id: 'bever',
    name: 'Bever',
    latin: 'Castor fiber',
    size: '80-100 cm kop-romp; ongeveer 18-30 kg',
    abundance: 'Lokaal algemeen bij rivieren, plassen en moerassen',
    rarity: 'Plaatselijk algemeen; nog niet overal gevestigd',
    viewing: 'Vooral rond zonsondergang en in de nacht',
    ecosystemRole: 'Ecosysteemingenieur: maakt met dammen en knaagwerk nieuwe natte leefgebieden',
    facts: ['De bever heeft oranje snijtanden die blijven doorgroeien.', 'De platte staart wordt gebruikt als roer en om alarm te slaan.'],
    story: 'Na uitroeiing in Nederland werd de bever vanaf 1988 opnieuw uitgezet.',
    features: ['Groot knaagdier met een brede, geschubde staart.', 'Dichte bruine waterafstotende vacht.', 'Knaagsporen en afgeknaagde takken verraden vaak zijn aanwezigheid.'],
    photos: [commonsPhoto('Річковий бобер (Castor fiber).jpg', 'Ryzhkov Sergey', 'CC BY-SA 4.0')]
  },
  {
    id: 'beverrat',
    name: 'Beverrat',
    latin: 'Myocastor coypus',
    size: '40-65 cm kop-romp; ongeveer 4-9 kg',
    abundance: 'Sporadisch in Nederland, vooral dicht bij de grens',
    rarity: 'Zeldzaam; wordt actief bestreden als invasieve exoot',
    viewing: 'Overdag en in de schemering langs rustige oevers',
    ecosystemRole: 'Planteneter die oevers kan aantasten door te graven en te foerageren',
    facts: ['De grote oranje snijtanden zijn goed zichtbaar.', 'Beverratten hebben aan de achterpoten zwemvliezen, maar niet aan de voorpoten.'],
    story: 'De soort werd voor de bontproductie ingevoerd; ontsnapte dieren vestigden zich in het wild.',
    features: ['Groot, stevig knaagdier met lange ronde staart.', 'Gele tot oranje snijtanden en witte snorharen.', 'Kleine oren en dichte bruine vacht.'],
    photos: [commonsPhoto('Ragondin (Myocastor coypus) (39).jpg', 'Gzen92', 'CC BY-SA 4.0')]
  },
  {
    id: 'bruinvis',
    name: 'Bruinvis',
    latin: 'Phocoena phocoena',
    size: '1,4-1,9 m lang; ongeveer 45-70 kg',
    abundance: 'Regelmatig in de Noordzee en langs de Nederlandse kust',
    rarity: 'Niet zeldzaam in de Noordzee, maar lastig te tellen',
    viewing: 'Het hele jaar; vaak vanaf de kust of een veerboot bij rustig weer',
    ecosystemRole: 'Roofdier dat kleine vissen en inktvissen eet',
    facts: ['Bruinvissen zijn dolfijnachtigen, maar kleiner en hebben geen lange snuit.', 'Ze komen vaak kort en zonder hoge sprong boven water.'],
    story: 'De bruinvis is de kleinste walvisachtige die regelmatig in de Noordzee voorkomt.',
    features: ['Kleine, gedrongen walvisachtige met een stompe snuit.', 'Donkergrijze rug en lichtere flanken en buik.', 'Lage driehoekige rugvin.'],
    photos: [commonsPhoto('Marsvin (Phocoena phocoena).jpg', 'Malene Thyssen', 'CC BY-SA 3.0')]
  },
  {
    id: 'grijze-zeehond',
    name: 'Grijze zeehond',
    latin: 'Halichoerus grypus',
    size: '1,6-2,3 m lang; ongeveer 100-300 kg',
    abundance: 'Duizenden dieren in de Waddenzee en de Zeeuwse Delta',
    rarity: 'Algemeen in kustgebieden',
    viewing: 'Het hele jaar op zandbanken; jongen worden vooral in de winter geboren',
    ecosystemRole: 'Toppredator die vis eet en voedingsstoffen tussen zee en zandbanken verplaatst',
    facts: ['Mannetjes zijn groter dan vrouwtjes en hebben een langere, rechte snuit.', 'Pups worden met een witte vacht geboren.'],
    story: 'De grijze zeehond keerde na sterke achteruitgang terug naar Nederlandse kustgebieden.',
    features: ['Groot en robuust lichaam met een lange snuit.', 'Vacht grijs met donkere vlekken; tekening verschilt per dier.', 'Voorvinnen klein en achtervinnen naar achter gericht.'],
    photos: [commonsPhoto('Focas grises (Halichoerus grypus), playa de Horsey, Norfolk, Inglaterra, 2022-11-20, DD 11.jpg', 'Diego Delso', 'CC BY-SA 4.0')]
  },
  {
    id: 'dwergvinvis',
    name: 'Dwergvinvis',
    latin: 'Balaenoptera acutorostrata',
    size: '7-10 m lang; ongeveer 5-10 ton',
    abundance: 'Trekker door de Noordzee; aantallen verschillen per seizoen',
    rarity: 'Zeldzaam maar geregeld op zee waargenomen',
    viewing: 'Vooral in de zomermaanden op open zee',
    ecosystemRole: 'Baleinwalvis die kleine vissen en krill uit het water filtert',
    facts: ['De dwergvinvis is de kleinste soort uit de familie van de vinvissen.', 'De brede witte band op de borstvin is een handig herkenningskenmerk.'],
    story: 'Ondanks de naam is de dwergvinvis een enorm dier dat lange afstanden aflegt.',
    features: ['Slanke, gestroomlijnde walvis met een spitse kop.', 'Donkere rug en lichte buik.', 'Kleine rugvin ver naar achteren en vaak een witte band op de borstvin.'],
    photos: [commonsPhoto('Balaenoptera acutorostrata Saint-Laurent 02.jpg', 'Cephas', 'CC BY-SA 3.0')]
  },
  {
    id: 'bultrug',
    name: 'Bultrug',
    latin: 'Megaptera novaeangliae',
    size: '12-17 m lang; ongeveer 25-35 ton',
    abundance: 'Trekt door oceanen; soms waargenomen in de Noordzee',
    rarity: 'Zeldzame bezoeker van Nederlandse wateren',
    viewing: 'Vooral tijdens migraties op open zee; in Nederland slechts af en toe',
    ecosystemRole: 'Filtert krill en kleine vissen en verplaatst voedingsstoffen over grote afstanden',
    facts: ['Bultruggen zingen lange, veranderende liederen.', 'De borstvinnen zijn uitzonderlijk lang en kunnen tot een derde van de lichaamslengte zijn.'],
    story: 'Na bescherming tegen de commerciële walvisjacht zijn veel bultrugpopulaties hersteld.',
    features: ['Grote walvis met een knobbelige kop en lange borstvinnen.', 'Duidelijke bulten op de kop en voorrand van de vinnen.', 'Rugvin op een lage bult, gevolgd door een brede staartvin.'],
    photos: [commonsPhoto('Humpback whale (Megaptera novaeangliae) calf Moorea 2.jpg', 'Charles J. Sharp', 'CC BY-SA 4.0')]
  },
  {
    id: 'gewone-zeehond',
    name: 'Gewone zeehond',
    latin: 'Phoca vitulina',
    size: '1,2-1,9 m lang; ongeveer 50-170 kg',
    abundance: 'Duizenden dieren in de Waddenzee en de Zeeuwse Delta',
    rarity: 'Algemeen op Nederlandse zandbanken',
    viewing: 'Bij laag water rustend op zandbanken; jongen worden vooral in de zomer geboren',
    ecosystemRole: 'Roofdier dat vis, kreeftachtigen en inktvissen eet',
    facts: ['Pups kunnen al kort na de geboorte zwemmen.', 'De V-vormige neusgaten helpen hem onderscheiden van de grijze zeehond.'],
    story: 'Bescherming van rustplaatsen en waterkwaliteit hielp de populatie na eerdere sterke achteruitgang herstellen.',
    features: ['Ronde kop met korte snuit en V-vormige neusgaten.', 'Grijze of bruine vacht met donkere vlekken.', 'Kleiner en ronder van kop dan de grijze zeehond.'],
    photos: [commonsPhoto('Common seal (Phoca vitulina) 2.jpg', 'Charles J. Sharp', 'CC BY-SA 4.0')]
  },
  {
    id: 'witsnuitdolfijn',
    name: 'Witsnuitdolfijn',
    latin: 'Lagenorhynchus albirostris',
    size: '2,5-3 m lang; ongeveer 180-350 kg',
    abundance: 'Leeft vooral in de noordelijke Noordzee; soms dichter bij de kust',
    rarity: 'Zeldzaam langs de Nederlandse kust',
    viewing: 'Op open zee, soms te zien vanaf een boot',
    ecosystemRole: 'Roofdier dat vis, inktvissen en kreeftachtigen eet',
    facts: ['De lichte snuit en lichte vlekken op de flanken zijn herkenbaar.', 'Witsnuitdolfijnen zwemmen soms in groepen en spelen in de boeggolf.'],
    story: 'Deze koudwatersoort kan bij voedselrijke perioden zuidelijker verschijnen dan gewoonlijk.',
    features: ['Stevige dolfijn met korte, lichte snuit.', 'Donkere rug met opvallende lichte flanken.', 'Hoge, gebogen rugvin.'],
    photos: [commonsPhoto('White-beaked dolphin (Lagenorhynchus albirostris) bow-riding Eyjafjordur.jpg', 'Charles J. Sharp', 'CC BY-SA 4.0')]
  },
  {
    id: 'tuimelaar',
    name: 'Tuimelaar',
    latin: 'Tursiops truncatus',
    size: '2,5-3,8 m lang; ongeveer 150-650 kg',
    abundance: 'Kleine kustgroepen in de Noordzee; af en toe in Nederlandse wateren',
    rarity: 'Zeldzaam langs de Nederlandse kust',
    viewing: 'Op open zee of vanaf de kust bij uitzonderlijke waarnemingen',
    ecosystemRole: 'Sociaal roofdier dat vis en inktvis eet',
    facts: ['Tuimelaars gebruiken fluitjes en klikgeluiden om te communiceren en echoloceren.', 'De soort kan zowel in kustwateren als op open zee leven.'],
    story: 'Een tuimelaar kan zijn hele leven in een vaste groep blijven of tussen groepen verplaatsen.',
    features: ['Stevige dolfijn met een duidelijke, korte snuit.', 'Grijze rug met lichtere buik.', 'Gebogen rugvin in het midden van de rug.'],
    photos: [commonsPhoto('010 Atlantic bottlenose dolphin jumping at Pelican point Photo by Giles Laurent.jpg', 'Giles Laurent', 'CC BY-SA 4.0')]
  }
];

export const mammalSets = [
  { id: 'zoogdieren-1', name: 'Zoogdieren 1', species: zoogdieren1 },
  { id: 'zoogdieren-2', name: 'Zoogdieren 2', species: zoogdieren2 },
  { id: 'zoogdieren-3', name: 'Zoogdieren 3', species: zoogdieren3 }
];
