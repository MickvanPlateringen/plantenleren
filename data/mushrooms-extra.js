function createMushroom(id, name, latin, features, habitat, season, ecosystemRole, lookalikes, edibility, photoSearchTerms = []) {
  return {
    id,
    name,
    latin,
    isMushroom: true,
    size: 'De afmetingen verschillen per vruchtlichaam; let vooral op de herkenningskenmerken.',
    abundance: 'De kans op vinden hangt af van geschikte groeiplaatsen en weersomstandigheden.',
    rarity: 'De kans op waarnemen verschilt per groeiplaats en seizoen.',
    viewing: season,
    ecosystemRole,
    facts: ['Het zichtbare vruchtlichaam is tijdelijk; de zwamvlok groeit meestal in het substraat.'],
    story: 'Het zichtbare vruchtlichaam is slechts een deel van de schimmel; het grootste deel groeit meestal als zwamvlok in het substraat.',
    features,
    recognition: features.join(' '),
    history: `De naam ${name.toLowerCase()} sluit aan bij de herkenningskenmerken op deze kaart.`,
    photoSearchTerms,
    edibility,
    habitat,
    season,
    sporePrint: 'De sporenprint is geen kenmerk dat op de foto bij deze kaart wordt getoond.',
    lookalikes,
    photos: []
  };
}

const paddenstoelen2 = [
  createMushroom('roodbruine-schijnridderzwam', 'Roodbruine schijnridderzwam', 'Lepista flaccida', [
    'De trechtervormige hoed is oranje- tot roodbruin en heeft een golvende rand.',
    'De bleke plaatjes lopen af op de steel; de zwam groeit vaak in groepen.'
  ], 'bladstrooisel in loof- en gemengd bos', 'vooral in de herfst, soms tot in de winter', 'saprotroof; breekt strooisel af', 'Andere roodbruine trechterzwammen; kleur en plaatjes alleen zijn niet voldoende voor zekere determinatie.', 'Niet voor consumptie aanbevolen.', ['Clitocybe flaccida']),
  createMushroom('gewone-glimmerinktzwam', 'Gewone glimmerinktzwam', 'Coprinellus micaceus', [
    'De honingbruine, klokvormige hoed is vaak bedekt met fijne glinsterende korreltjes.',
    'De plaatjes verkleuren van bleek naar donker en kunnen uiteindelijk vervloeien.'
  ], 'stronken, begraven hout en boomvoeten', 'van voorjaar tot late herfst', 'saprotroof; groeit op en breekt dood hout af', 'Andere kleine inktzwammen; let op de glinsterende korreltjes en groei in groepen.', 'Niet als eetpaddenstoel aanbevolen.', ['Coprinus micaceus']),
  createMushroom('prachtvlamhoed', 'Prachtvlamhoed', 'Gymnopilus junonius', [
    'De grote geel- tot oranje-roestbruine hoed heeft vaak fijne schubjes.',
    'De stevige steel draagt meestal een ring; de zwam groeit in forse groepen op hout.'
  ], 'stammen en stronken van loofbomen', 'vooral in de herfst', 'saprotroof; breekt dood hout af', 'Andere oranje houtzwammen en vlamhoeden.', 'Niet eten; de soort is bitter en de eetbaarheid is ongeschikt als determinatiekenmerk.', ['Gymnopilus spectabilis']),
  createMushroom('gewoon-fluweelpootje', 'Gewoon fluweelpootje', 'Flammulina velutipes', [
    'De glanzende oranje hoed is vochtig kleverig; de plaatjes zijn witachtig.',
    'De steel is donkerbruin tot zwart en fluweelachtig aan de basis.'
  ], 'dood loofhout, vaak op iep, populier en wilg', 'late herfst en winter, soms tijdens dooi', 'saprotroof; breekt dood loofhout af', 'Andere winterse houtzwammen; controleer de donkere fluweelsteel en groeiplaats.', 'Niet consumeren op basis van deze kaart of een foto.', ['Flammulina velutipes var. velutipes']),
  createMushroom('amethistzwam', 'Amethistzwam', 'Laccaria amethystina', [
    'Hoed, plaatjes en steel zijn bij verse exemplaren opvallend violet tot amethistkleurig.',
    'De kleur verbleekt bij droogte en ouderdom; de plaatjes staan relatief ver uit elkaar.'
  ], 'op de grond in loof- en gemengd bos', 'vooral in de herfst', 'mycorrhiza; leeft in samenwerking met boomwortels', 'Andere kleine paarse paddenstoelen; kleur kan sterk verbleken.', 'Niet consumeren op basis van een foto; laat determinatie aan een deskundige over.', ['Laccaria amethystea']),
  createMushroom('gewoon-elfenschermpje', 'Gewoon elfenschermpje', 'Mycena pura', [
    'De hoed is vaak lila of rozeachtig, maar kan ook bleek of bruinachtig zijn.',
    'De plaatjes zijn relatief wijd uiteenstaand; de geur is vaak radijsachtig.'
  ], 'bladstrooisel in loof- en gemengd bos', 'van zomer tot late herfst', 'saprotroof; verteert afgevallen bladeren en ander strooisel', 'Andere mycena’s en kleine plaatjeszwammen; geur en kleur kunnen variëren.', 'Niet eten; kan giftige stoffen bevatten.', ['Mycena pura var. pura']),
  createMushroom('vliegenzwam', 'Vliegenzwam', 'Amanita muscaria', [
    'De rode hoed draagt vaak witte vlokjes, die door regen kunnen verdwijnen.',
    'De witte steel heeft een ring en staat in een beursvormige verdikking aan de basis.'
  ], 'op de grond bij berken, dennen en sparren', 'van zomer tot late herfst', 'mycorrhiza; leeft samen met boomwortels', 'Andere amanieten; controleer de hoed, ring en steelbasis samen.', 'GIFTIG. Niet eten; bevat onder meer iboteenzuur en muscimol.', ['Agaricus muscarius']),
  createMushroom('nevelzwam', 'Nevelzwam', 'Clitocybe nebularis', [
    'De grote hoed is grijs tot nevelgrijs en spreidt vanuit een bolle vorm uit.',
    'De bleke plaatjes lopen iets af op de steel; vaak staan meerdere exemplaren in groepen.'
  ], 'bladstrooisel in loof- en gemengd bos', 'vooral in de herfst', 'saprotroof; verteert bosstrooisel', 'Andere grijze trechterzwammen; de geur en groeiplaats kunnen helpen, maar zijn geen bewijs.', 'Niet eten; kan maag-darmklachten veroorzaken.', ['Lepista nebularis']),
  createMushroom('gewone-beurszwam', 'Gewone beurszwam', 'Volvopluteus gloiocephalus', [
    'De gladde, grijsbruine hoed is eerst klokvormig en spreidt later uit.',
    'De plaatjes verkleuren roze; aan de steelbasis zit een duidelijke beurs, maar geen ring.'
  ], 'voedselrijke grond, compost en plantenresten', 'van late lente tot de herfst', 'saprotroof; groeit op organisch materiaal in de bodem', 'Andere beurszwammen en amanieten; roze plaatjes en het ontbreken van een ring zijn belangrijk.', 'Niet consumeren op basis van deze kaart; laat determinatie controleren.', ['Volvariella gloiocephala', 'Volvariella speciosa']),
  createMushroom('melksteelmycena', 'Melksteelmycena', 'Mycena galopus', [
    'De kleine grijsbruine hoed heeft een opvallende bult en een doorschijnend gestreepte rand.',
    'Bij beschadiging van de steel komt wit melksap vrij; de zwam groeit tussen strooisel.'
  ], 'blad- en naaldstrooisel in bossen', 'vooral in de herfst', 'saprotroof; helpt bladeren en naalden afbreken', 'Andere kleine mycena’s; melksap uit de steel is een nuttige aanwijzing.', 'Niet voor consumptie aanbevolen.', ['Mycena galopus var. galopus']),
  createMushroom('grote-kale-inktzwam', 'Grote kale inktzwam', 'Coprinopsis atramentaria', [
    'De grijze, gladde hoed is eerst eivormig en spreidt later uit met een geplooide rand.',
    'De plaatjes vervloeien bij rijping tot zwarte inkt; de steel is wit en glad.'
  ], 'op begraven hout, stronken en voedselrijke grond', 'van voorjaar tot late herfst', 'saprotroof; breekt organisch materiaal af', 'Andere grijze inktzwammen; let op het kale oppervlak en de geplooide hoed.', 'Niet eten; kan in combinatie met alcohol een ernstige reactie veroorzaken.', ['Coprinus atramentarius']),
  createMushroom('zadelzwam', 'Zadelzwam', 'Polyporus squamosus', [
    'De brede, waaiervormige hoed heeft donkere schubben op een lichte ondergrond.',
    'Aan de onderzijde zitten fijne poriën; de korte steel zit vaak zijdelings aan het hout.'
  ], 'stammen en takken van loofbomen', 'van voorjaar tot herfst', 'saprotroof en soms parasitair; veroorzaakt houtrot in loofbomen', 'Andere grote plaatjes- en buisjeszwammen op hout; let op hoedschubben en zijdelingse aanhechting.', 'Niet consumeren op basis van deze kaart of foto.', ['Cerioporus squamosus']),
  createMushroom('gewoon-eekhoorntjesbrood', 'Gewoon eekhoorntjesbrood', 'Boletus edulis', [
    'De stevige hoed is kastanjebruin; de buisjes onder de hoed verkleuren van wit naar geelgroen.',
    'De dikke, lichte steel heeft vaak een fijn netpatroon aan de bovenkant.'
  ], 'op de grond bij eik, beuk, berk en naaldbomen', 'vooral in de zomer en herfst', 'mycorrhiza; leeft samen met boomwortels', 'Andere boleten; controleer buisjes, steelnet en verkleuringen zorgvuldig.', 'Niet eten op basis van deze kaart of een foto; verwisselingen kunnen gevaarlijk zijn.', ['Boletus edulis sensu lato']),
  createMushroom('kastanjeboleet', 'Kastanjeboleet', 'Imleria badia', [
    'De kastanjebruine hoed is vaak glad en voelt bij vochtig weer enigszins kleverig.',
    'De gele buisjes en poriën kunnen bij druk blauwgroen verkleuren.'
  ], 'op de grond bij naaldbomen en soms loofbomen', 'van zomer tot late herfst', 'mycorrhiza; leeft samen met boomwortels', 'Andere bruine boleten; kleurverandering en groeiplaats moeten samen worden bekeken.', 'Niet consumeren op basis van deze kaart of foto.', ['Boletus badius', 'Xerocomus badius']),
  createMushroom('geweizwam', 'Geweizwam', 'Xylaria hypoxylon', [
    'De kleine vruchtlichamen vertakken als geweitjes en zijn aan de uiteinden vaak wit berijpt.',
    'Oudere exemplaren kleuren donker tot zwart en groeien in groepjes op hout.'
  ], 'dood loofhout en stronken', 'het hele jaar te vinden, vooral zichtbaar in herfst en winter', 'saprotroof; breekt dood hout af', 'Andere knots- en geweizwammen; de vertakte vorm en bleke uiteinden zijn kenmerkend.', 'Niet als eetpaddenstoel beschouwd.', ['Xylaria hypoxylon var. hypoxylon']),
  createMushroom('houtknotszwam', 'Houtknotszwam', 'Xylaria polymorpha', [
    'De stevige, onregelmatige knotsen zijn donkerbruin tot zwart en staan vaak in bundels.',
    'De binnenkant is wit; de vruchtlichamen komen uit begraven of zichtbaar loofhout.'
  ], 'stronken en begraven loofhout', 'het hele jaar aanwezig, vaak opvallend in herfst en winter', 'saprotroof; verteert dood loofhout', 'Andere Xylaria-soorten; de dikke knotsvorm helpt bij herkenning.', 'Niet eetbaar.', ['Xylaria polymorpha var. polymorpha'])
];

const paddenstoelen3 = [
  createMushroom('witte-bultzwam', 'Witte bultzwam', 'Trametes gibbosa', [
    'De harde, brede hoed is wit tot grijzig en vaak duidelijk bultig aan de aanhechting.',
    'De onderzijde heeft langwerpige, labyrintachtige poriën die radiaal lopen.'
  ], 'dood loofhout, vooral beuk', 'het hele jaar zichtbaar', 'saprotroof; veroorzaakt witrot in dood hout', 'Andere Trametes-soorten; de bultige aanhechting en langwerpige poriën zijn kenmerkend.', 'Niet eetbaar.', ['Coriolus gibbosus']),
  createMushroom('gele-korstzwam', 'Gele korstzwam', 'Stereum hirsutum', [
    'De dunne, leerachtige vruchtlichamen groeien als overlappende waaiertjes op hout.',
    'De behaarde bovenzijde is geel-, oranje- en bruinachtig; de gladde onderzijde heeft geen poriën.'
  ], 'dode takken en stammen van loofbomen', 'het hele jaar zichtbaar', 'saprotroof; breekt dood hout af', 'Andere korstzwammen en kleine houtzwammen; deze soort heeft geen poriën aan de onderzijde.', 'Niet eetbaar.', ['Thelephora hirsuta']),
  createMushroom('berkenzwam', 'Berkenzwam', 'Fomitopsis betulina', [
    'De ronde tot hoefvormige hoed is lichtbruin, leerachtig en heeft een gladde rand.',
    'De poriënlaag aan de onderzijde is wit; de zwam groeit vrijwel uitsluitend op berken.'
  ], 'stammen en takken van berken', 'het hele jaar zichtbaar', 'saprotroof en parasitair; veroorzaakt bruinrot in berkenhout', 'Andere lichte houtzwammen; de sterke binding met berk is een belangrijk kenmerk.', 'Niet als voedselpaddenstoel aanbevolen.', ['Piptoporus betulinus', 'Polyporus betulinus']),
  createMushroom('roodporiehoutzwam', 'Roodporiehoutzwam', 'Daedaleopsis confragosa', [
    'De hoed is grijsbruin tot roodbruin en groeit als een zittende waaier op takken.',
    'De poriën zijn vaak langwerpig of doolhofachtig en kunnen bij beschadiging roodbruin verkleuren.'
  ], 'dood hout van loofbomen, vaak wilg en berk', 'het hele jaar zichtbaar', 'saprotroof; veroorzaakt witrot in hout', 'Andere doolhofzwammen; let op de roodbruine verkleuring bij beschadiging.', 'Niet eetbaar.', ['Daedalea confragosa']),
  createMushroom('gewoon-elfenbankje', 'Gewoon elfenbankje', 'Trametes versicolor', [
    'De dunne waaiervormige hoed heeft vaak concentrische banden in meerdere kleuren.',
    'De onderzijde is wit tot crème en bestaat uit zeer kleine, ronde poriën.'
  ], 'dood loofhout, stronken en takken', 'het hele jaar zichtbaar', 'saprotroof; breekt dood hout af', 'Andere Trametes-soorten; bekijk de gekleurde banden en kleine ronde poriën.', 'Niet eetbaar als gewone paddenstoel.', ['Coriolus versicolor', 'Polyporus versicolor']),
  createMushroom('echte-tonderzwam', 'Echte tonderzwam', 'Fomes fomentarius', [
    'De grote hoefvormige hoed is grijs en heeft vaak meerdere groeiranden.',
    'De harde, bruine binnenkant en grijze bovenzijde groeien jarenlang door op stammen.'
  ], 'stammen van beuk en berk', 'het hele jaar zichtbaar', 'parasiet en saprotroof; veroorzaakt witrot en leeft verder op dood hout', 'Andere grote hoefzwammen; de grijze, gelaagde hoed is kenmerkend.', 'Niet eetbaar.', ['Agaricus fomentarius', 'Ungulina fomentaria']),
  createMushroom('dikrandtonderzwam', 'Dikrandtonderzwam', 'Ganoderma adspersum', [
    'De grote, harde hoed is grijsbruin tot donkerbruin met een dikke, afgeronde groeirand.',
    'De poriën zijn witachtig en kunnen bij aanraken bruin verkleuren; de zwam groeit aan de stamvoet.'
  ], 'stamvoeten en wortels van loofbomen, vaak beuk en eik', 'het hele jaar zichtbaar', 'parasiet en saprotroof; veroorzaakt witrot', 'Andere Ganoderma-soorten; de dikke rand en grote, houtige vruchtlichamen helpen bij herkenning.', 'Niet eetbaar.', ['Ganoderma australe', 'Ganoderma europaeum']),
  createMushroom('grijze-buisjeszwam', 'Grijze buisjeszwam', 'Bjerkandera adusta', [
    'De dunne, grijswitte hoeden groeien dakpansgewijs op dood hout.',
    'De poriënlaag is grijs tot roetzwart, met een opvallend scherp begrensde witte groeirand.'
  ], 'dood loofhout en stronken', 'het hele jaar zichtbaar', 'saprotroof; veroorzaakt witrot in hout', 'Andere kleine grijze houtzwammen; let op de donkere poriënlaag en witte rand.', 'Niet eetbaar.', ['Polyporus adustus']),
  createMushroom('zwavelzwam', 'Zwavelzwam', 'Laetiporus sulphureus', [
    'De dikke, overlappende waaiers zijn fel geel tot oranje en groeien aan levende of dode bomen.',
    'De onderzijde heeft kleine gele poriën; oudere vruchtlichamen verbleken en worden broos.'
  ], 'stammen van loofbomen, vooral eik en wilg', 'van late lente tot de herfst', 'parasiet en saprotroof; veroorzaakt bruinrot in hout', 'Andere oranje houtzwammen; kleur, dikke waaiers en groeiboom zijn samen van belang.', 'Niet consumeren; sommige mensen reageren allergisch en determinatie op foto is onveilig.', ['Polyporus sulphureus']),
  createMushroom('waaiertje', 'Waaiertje', 'Schizophyllum commune', [
    'De kleine, waaiervormige hoedjes zijn wit tot grijzig en dicht behaard.',
    'De plaatjes zijn in de lengterichting gespleten en krullen bij droogte naar binnen.'
  ], 'dood loofhout en soms ander plantaardig materiaal', 'het hele jaar zichtbaar, vooral na regen', 'saprotroof; breekt dood hout af', 'Andere kleine behaarde houtzwammen; de gespleten plaatjes zijn opvallend.', 'Niet voor consumptie aanbevolen.', ['Agaricus alneus']),
  createMushroom('echt-judasoor', 'Echt judasoor', 'Auricularia auricula-judae', [
    'De gelatineachtige, oorvormige vruchtlichamen zijn roodbruin en doorschijnend.',
    'Ze groeien vaak aan vlierhout en verschrompelen bij droogte, maar zwellen na regen weer op.'
  ], 'dood hout van vlier en andere loofbomen', 'het hele jaar mogelijk, vooral zichtbaar in natte perioden', 'saprotroof; breekt dood hout af', 'Andere trilzwammen; de oorvorm en gelatineachtige structuur zijn kenmerkend.', 'Niet consumeren op basis van deze kaart of foto.', ['Hirneola auricula-judae', 'Exidia auricula-judae']),
  createMushroom('gewone-oesterzwam', 'Gewone oesterzwam', 'Pleurotus ostreatus', [
    'De grijze tot bruinige hoeden zijn schelp- of waaiervormig en groeien in dakpansgewijze bundels.',
    'De witte plaatjes lopen ver af langs de zijdelings geplaatste steel.'
  ], 'stammen en stronken van loofbomen, vooral beuk en populier', 'vooral in de herfst en winter', 'saprotroof en zwak parasitair; breekt loofhout af', 'Andere oesterzwammen en plaatjeszwammen op hout; groeiplaats en plaatjes zijn belangrijk.', 'Niet eten op basis van deze kaart; laat determinatie door een deskundige controleren.', ['Pleurotus ostreatus sensu lato']),
  createMushroom('parelstuifzwam', 'Parelstuifzwam', 'Lycoperdon perlatum', [
    'Het peervormige, witte vruchtlichaam is bedekt met kleine parelachtige wratjes.',
    'Bij rijpheid ontstaat bovenaan een opening waar de rijpe inhoud uit kan stuiven.'
  ], 'op de grond in bossen, parken en graslanden', 'van zomer tot late herfst', 'saprotroof; groeit op organisch materiaal in de bodem', 'Andere stuifzwammen; let op de stekelige wratjes en peervormige basis.', 'Niet consumeren op basis van een foto; jonge stuifzwammen kunnen met andere soorten worden verward.', ['Lycoperdon gemmatum']),
  createMushroom('reuzenbovist', 'Reuzenbovist', 'Calvatia gigantea', [
    'Het ronde, witte vruchtlichaam kan uitzonderlijk groot worden en heeft geen steel.',
    'De binnenkant is bij jonge exemplaren wit en wordt bij rijping geelbruin tot olijfbruin.'
  ], 'voedselrijke graslanden, parken en bermen', 'van zomer tot herfst', 'saprotroof; groeit op organisch materiaal in de bodem', 'Andere grote bovisten; controleer dat het vruchtlichaam van binnen volledig wit is, zonder plaatjes of steel.', 'Niet eten op basis van deze kaart of foto.', ['Langermannia gigantea', 'Lycoperdon giganteum']),
  createMushroom('reuzenzwam', 'Reuzenzwam', 'Meripilus giganteus', [
    'De grote bundels bestaan uit brede waaiers met bruine banden en een lichte rand.',
    'De poriën verkleuren bij aanraking of kneuzing snel donkerbruin tot zwart.'
  ], 'aan de voet en op wortels van loofbomen, vooral beuk', 'van zomer tot herfst', 'parasiet en saprotroof; veroorzaakt witrot aan wortels en stamvoet', 'Andere grote bundelvormige houtzwammen; de snel zwart verkleurende poriën zijn kenmerkend.', 'Niet consumeren op basis van deze kaart of foto.', ['Polyporus giganteus']),
  createMushroom('gekraagde-aardster', 'Gekraagde aardster', 'Geastrum triplex', [
    'De buitenlaag splijt bij rijping in stervormige slippen en vormt een duidelijke kraag.',
    'In het midden staat een bolletje met een opening waar rijpe sporen uit kunnen komen.'
  ], 'op strooisel in loofbossen, vaak bij beuk en eik', 'van zomer tot late herfst; oude exemplaren blijven lang zichtbaar', 'saprotroof; verteert strooisel en ander organisch materiaal', 'Andere aardsterren; de kraag onder het centrale bolletje is onderscheidend.', 'Niet eetbaar.', ['Geastrum indicum']),
  createMushroom('gele-aardappelbovist', 'Gele aardappelbovist', 'Scleroderma citrinum', [
    'Het stevige, aardappelvormige vruchtlichaam heeft een dikke geelbruine schil met schubben.',
    'Bij rijping wordt de binnenkant donker paarsbruin en scheurt de buitenlaag onregelmatig open.'
  ], 'op de grond bij loof- en naaldbomen', 'van zomer tot late herfst', 'mycorrhiza; leeft samen met boomwortels', 'Bovisten en aardsterren; de dikke schil en donkere binnenkant helpen onderscheid maken.', 'GIFTIG. Niet eten; kan ernstige maag-darmklachten veroorzaken.', ['Scleroderma aurantium', 'Scleroderma vulgare']),
  createMushroom('geel-hoorntje', 'Geel hoorntje', 'Calocera cornea', [
    'De kleine, gele vruchtlichamen zijn slank en hoorntjesvormig, vaak met een stompe of gespleten top.',
    'Ze groeien in groepjes op dood loofhout en voelen taai en geleiachtig aan.'
  ], 'dood loofhout en stronken', 'het hele jaar zichtbaar bij vochtig weer', 'saprotroof; verteert dood hout', 'Andere gele trilzwammen en koraalzwammen; het kleine hoorntje op hout is kenmerkend.', 'Niet als voedselpaddenstoel aanbevolen.', ['Calocera cornea var. cornea']),
  createMushroom('witte-kluifzwam', 'Witte kluifzwam', 'Helvella crispa', [
    'De witte tot crème hoed heeft onregelmatige, zadelachtige lobben.',
    'De steel is opvallend gegroefd en hol; de zwam groeit op de grond in bos en langs paden.'
  ], 'op de grond in loofbos en langs bosranden', 'van late zomer tot herfst', 'waarschijnlijk mycorrhiza; de ecologie is niet volledig opgehelderd', 'Andere kluifzwammen; let op de bleke gelobde hoed en gegroefde steel.', 'Niet eten; kluifzwammen kunnen schadelijke stoffen bevatten.', ['Helvella crispa var. crispa']),
  createMushroom('grote-oranje-bekerzwam', 'Grote oranje bekerzwam', 'Aleuria aurantia', [
    'De fel oranje vruchtlichamen zijn kom- tot schotelvormig en hebben een gladde binnenzijde.',
    'Ze groeien vaak in groepjes op kale, verstoorde grond en zijn kwetsbaar en dunwandig.'
  ], 'kale of verstoorde grond, zoals bospaadjes en bermen', 'van zomer tot late herfst', 'saprotroof; groeit op organisch materiaal in de bodem', 'Andere oranje bekerzwammen; kleur alleen is geen zekere determinatie.', 'Niet consumeren op basis van deze kaart of foto.', ['Peziza aurantia']),
  createMushroom('grote-stinkzwam', 'Grote stinkzwam', 'Phallus impudicus', [
    'De hoge, holle steel draagt een olijfgroene slijmerige hoed die naar aas ruikt.',
    'Jonge exemplaren zitten als een witachtige, eivormige structuur in de bodem.'
  ], 'op strooisel en begraven hout in loof- en gemengd bos', 'van zomer tot late herfst', 'saprotroof; de geur lokt insecten die helpen bij verspreiding', 'Andere stinkzwammen; de sterke geur en hoge steel zijn kenmerkend.', 'Niet consumeren op basis van deze kaart of foto.', ['Ithyphallus impudicus'])
];

export const additionalMushroomSets = [
  { id: 'paddenstoelen-2', name: 'Paddenstoelen 2', species: paddenstoelen2 },
  { id: 'paddenstoelen-3', name: 'Paddenstoelen 3', species: paddenstoelen3 }
];
