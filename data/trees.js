function createTree(id, name, latin, commonsName, part, features, native = false, photoSearchTerms = []) {
  const reproductivePattern = {
    kegel: /\b(cone|cones|strobilus|strobili)\b/i,
    bes: /\b(female\s+cones?|berries|berry|fruits?|seeds?)\b/i,
    zaad: /\b(seeds?|fruits?|nuts?)\b/i,
    zaadrok: /\b(arils?|seeds?)\b/i
  }[part];
  const searchParts = {
    kegel: ['cones', 'cone'],
    bes: ['berries', 'berry'],
    zaad: ['seeds', 'seed', 'fruit'],
    zaadrok: ['aril', 'arils']
  }[part];
  const nativeText = native
    ? 'Van nature aanwezig in Nederland; lokaal kan de verspreiding verschillen.'
    : 'In Nederland vooral aangeplant; van nature afkomstig uit andere delen van de wereld.';
  return {
    id,
    name,
    latin,
    size: 'Hoogte en kroonvorm variëren met leeftijd, groeiplaats en snoei.',
    abundance: nativeText,
    rarity: 'De kans om deze soort te zien hangt sterk af van parken, tuinen en bosaanplant.',
    viewing: 'Het hele jaar; blad, naalden, kegels en vruchten zijn per seizoen verschillend zichtbaar.',
    ecosystemRole: 'Biedt structuur en schuil- of nestgelegenheid; zaden en vruchten kunnen voedsel zijn voor dieren.',
    facts: [`De herkenbare voortplantingsstructuur is de ${part}.`],
    story: 'Vergelijk de vorm van de boom met het blad en de voortplantingsstructuur; gebruik meerdere kenmerken samen.',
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
