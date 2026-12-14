// Eesti
import { strip } from '../lib.mjs';
import alt from './alt-et.mjs';

export default {
  nav: {
    home: 'Avaleht', rooms: 'Toad', offers: 'Eripakkumised', about: 'Meist', contacts: 'Kontakt',
    book: 'Broneeri', menu: 'Menüü', main: 'Peamenüü', langLabel: 'Saidi keel',
    skip: 'Liigu sisu juurde', homeLabel: 'Merekivi — avalehele', crumbs: 'Navigatsioonirada'
  },
  common: {
    from: 'alates', perNight: '/ öö', m2: 'm²', upTo: 'kuni', guestsShort: 'külalist',
    guestForms: { one: 'külaline', other: 'külalist' },
    breakfastIncluded: 'hommikusöök hinnas', book: 'Broneeri', details: 'Vaata lähemalt', photos: 'fotot', yes: 'jah'
  },
  footer: {
    tagline: 'Perekondlik külalistemaja männimetsas Läänemere ääres.',
    navTitle: 'Navigatsioon', faq: 'Korduma kippuvad küsimused', contactsTitle: 'Kontakt', country: 'Eesti',
    hours: 'Iga päev 8.00–22.00', directTitle: 'Broneeri otse',
    directText: 'Parim hind ja kingitused — ainult meie kodulehel.', directCta: 'Vaata vabu kuupäevi',
    demo: 'Demoleht. Nimi ja kontaktandmed on väljamõeldud.', photos: 'Fotod:'
  },
  lightbox: { label: 'Fotode vaatamine', close: 'Sulge', prev: 'Eelmine foto', next: 'Järgmine foto' },
  carousel: { prev: 'Eelmine arvustus', next: 'Järgmine arvustus' },
  quick: {
    checkin: 'Saabumine', checkout: 'Lahkumine', guests: 'Külalised', choose: 'Vali kuupäev',
    submit: 'Kontrolli vabu kohti', hintCheckin: 'Vali saabumise kuupäev'
  },
  direct: {
    eyebrow: 'Otsebroneering',
    title: 'Broneeri otse — <em>soodsamalt</em> kui portaalide kaudu',
    lead: 'Broneerimisportaalid võtavad majutusasutuselt kuni 18% vahendustasu ja see on hinnas sees. Meilt otse broneerides ei maksa sa vahendajale — ja saad rohkem.',
    perks: [
      { icon: 'shield', title: 'Parim hind', text: 'Leidsid odavama? Hüvitame vahe.' },
      { icon: 'refresh', title: 'Tasuta tühistamine', text: 'Kuni 48 tundi enne saabumist.' },
      { icon: 'sauna', title: 'Saun kingituseks', text: '2 tundi sauna alates 3 ööst.' },
      { icon: 'key', title: 'Varajane saabumine', text: 'Tasuta, kui tuba on valmis.' }
    ],
    receiptLabel: 'Säästu näidisarvutus', receiptNo: 'Tšekk nr 0042',
    example: '{room}, {n} ööd, 2 külalist', ota: 'Portaali kaudu', site: 'Meie kodulehel',
    gift: 'Saun, 2 tundi', giftNote: 'kingituseks alates 3 ööst', save: 'Sinu sääst',
    note: 'Näide hooajavälise tööpäeva hinnaga.', cta: 'Broneeri otse'
  },
  meta: {
    hotelName: 'Merekivi külalistemaja',
    ogAlt: 'Merekivi külalistemaja mere ääres Narva-Jõesuus',
    amenityFeatures: ['Tasuta WiFi', 'Tasuta parkimine', 'Hommikusöök hinnas', 'Saun', 'Lemmikloomad lubatud', 'Elektriauto laadija', 'Rand 300 m kaugusel'],
    home: { title: 'Merekivi — külalistemaja mere ääres Narva-Jõesuus', description: '8 hubast tuba rannast 300 m kaugusel: männimets, puuküttega saun, hommikusöök hinnas, lemmikloomad lubatud. Broneeri otse — soodsam kui portaalides.' },
    rooms: { title: 'Toad ja hinnad — Merekivi külalistemaja, Narva-Jõesuu', description: '4 toatüüpi: hubasest „Männist“ kuni oma saunaga sviidini. Hinnad alates 69 € öö koos hommikusöögiga, tasuta parkimine.' },
    booking: { title: 'Broneeri vahendustasuta — Merekivi', description: 'Broneeri tuba otse: vali kuupäevad, tuba ja lisateenused. Ettemaksuta, tasuta tühistamine 48 tundi enne saabumist.' },
    offers: { title: 'Eripakkumised ja paketid — Merekivi, Narva-Jõesuu', description: 'Romantiline nädalavahetus saunaga sviidis, pere puhkus öö kingitusega ja 15% soodustus varajasel broneerimisel.' },
    about: { title: 'Meist ja kontakt — Merekivi külalistemaja', description: '1934. aasta villa lugu, meie meeskond, kuidas jõuda Narva-Jõesuusse ja vastused küsimustele: saabumine, lemmikloomad, parkimine, tühistamine.' },
    notfound: { title: 'Lehte ei leitud — Merekivi', description: 'Sellist lehte ei ole. Mine avalehele või vaata tube.' },
    room: (room, ctx) => {
      const r = ctx.t.data.rooms[room.id];
      return {
        title: `${strip(r.name)} — ${room.size} m², kuni ${room.guests} külalist | Merekivi`,
        description: `${strip(r.short)} Alates ${room.rate.weekday} € öö, hommikusöök hinnas. Broneeri otse.`
      };
    }
  },
  home: {
    hero: {
      eyebrow: 'Narva-Jõesuu · Eesti',
      title: 'Maja mere ääres, <em>kus kohisevad männid</em>',
      lead: 'Kaheksa valgusküllast tuba rannast 300 meetri kaugusel. Puuküttega saun, hommikusöök ja männimetsa vaikus.',
      captions: ['Kuldne tund rannas', 'Luited ja hele liiv', 'Puuküttega saun', 'Valgusküllased toad'],
      pause: 'Peata slaidiesitlus', play: 'Käivita slaidiesitlus'
    },
    intro: {
      eyebrow: 'Merekivi',
      statement: 'Taastasime 1934. aasta villa, et siin <em>kulgeks aeg aeglasemalt</em>: kaheksa tuba, puuküttega saun, kohalikust toorainest hommikusöök ja meri männiraja lõpus.',
      facts: [
        { value: '300 m', label: 'rannani mööda metsarada', count: 300 },
        { value: '8', label: 'tuba 2–4 külalisele', count: 8 },
        { value: '7,5 km', label: 'liivaranda', count: 7.5, decimals: 1 },
        { value: '1934', label: 'villa ehitusaasta' }
      ]
    },
    marquee: ['Meri', 'Море', 'Sea', 'Männid', 'Сосны', 'Pines', 'Saun', 'Сауна', 'Sauna', 'Vaikus', 'Тишина', 'Silence'],
    why: {
      eyebrow: 'Miks meie',
      title: 'Kõik, et <em>välja hingata</em>',
      lead: 'Väike maja männimetsas mere ääres. Ei mingit fuajeed ega kära — ainult hoolitsus detailide eest, mis muudavad reisi puhkuseks.'
    },
    rooms: {
      eyebrow: 'Toad',
      title: 'Neli toatüüpi — <em>kaheksa lugu</em>',
      lead: 'Hele puit, lina ja vill, aknad männimetsa või mere poole. Hommikusöök on iga toa hinnas.',
      all: 'Kõik toad'
    },
    reviews: { eyebrow: 'Arvustused', title: 'Külalised <em>tulevad tagasi</em>', ratingText: 'keskmine hinne {n} külalise arvustuse põhjal', label: 'Külaliste arvustused' },
    nearby: {
      eyebrow: 'Lähedal',
      title: 'Kõik on lähedal — <em>ja mitte midagi liigset</em>',
      lead: 'Rand, mets ja kuurordi promenaad on jalutuskäigu kaugusel. Narva linnus — autoga kahekümne minutiga.'
    },
    insta: { eyebrow: 'Instagram', lead: 'Märgi meid oma fotodel — parimad külaliste kaadrid jõuavad siia.', follow: 'Jälgi' },
    cta: { eyebrow: 'Meri ootab', title: 'Kas sinu kuupäevad <em>on veel vabad?</em>', button: 'Kontrolli kuupäevi' }
  },
  rooms: {
    eyebrow: 'Toad ja hinnad',
    title: 'Toad, kuhu <em>tahaks jääda</em>',
    lead: '8 tuba neljas tüübis — paarile, perele või rahulikuks nädalavahetuseks oma saunaga.',
    intro: 'Kõigi tubade hinnas on hommikusöök, WiFi ja parkimine. Igas toas on naturaalne puit, linane voodipesu, villased pleedid ja vaikus, mida on kuulda.',
    filterLabel: 'Tubade filter',
    filters: { all: 'Kõik', couple: 'Paarile', family: 'Perele', sea: 'Merevaade', sauna: 'Saunaga' },
    filterStatus: 'Kuvatud tube: {n}',
    openGallery: 'Ava galerii: {room}',
    compare: {
      eyebrow: 'Võrdlus', title: 'Toad <em>kõrvuti</em>', param: 'Näitaja', size: 'Pindala', guests: 'Külalised',
      bed: 'Voodi', view: 'Vaade', sauna: 'Oma saun', balcony: 'Rõdu või terrass', kitchen: 'Miniköök',
      bath: 'Vann', pets: 'Lemmikloomaga', units: 'Seda tüüpi tube', price: 'Hind öö kohta, alates'
    }
  },
  room: {
    size: 'Pindala', bed: 'Voodi', guests: 'Külalised', view: 'Vaade',
    about: 'Toast', amenities: 'Mugavused', always: ['breakfast', 'parking'],
    availability: 'Vabade kuupäevade kalender',
    availabilityNote: 'Igal kuupäeval on näha öö hind. Vali saabumine ja lahkumine — hind arvutatakse kohe.',
    legend: { free: 'Vaba', busy: 'Hõivatud', selected: 'Sinu kuupäevad' },
    noscript: 'Kalendri nägemiseks luba JavaScript või helista meile.',
    rules: 'Majareeglid',
    rulesList: [
      { icon: 'clock', title: 'Saabumine alates {in}, lahkumine kuni {out}', text: 'Varajane saabumine on tasuta, kui tuba on valmis.' },
      { icon: 'paw', title: 'Lemmikloomad', text: '15 € öö, kuni kaks lemmiklooma. Välja arvatud sviit.' },
      { icon: 'refresh', title: 'Tasuta tühistamine', text: 'Kuni 48 tundi enne saabumist.' },
      { icon: 'leaf', title: 'Vaikus pärast 23.00', text: 'Suitsetada saab ainult õues.' }
    ],
    weekendFrom: 'R–L alates {p}',
    pickDates: 'Vali kalendrist kuupäevad — näitame täpset hinda.',
    notes: ['Ettemaksuta', 'Tasuta tühistamine 48 h', 'Parim hind kodulehel'],
    othersEyebrow: 'Veel tube', others: 'Vaata <em>teisi tube</em>', allPhotos: 'Kõik fotod'
  },
  booking: {
    title: 'Broneerimine',
    heading: 'Broneerimine <em>vahendustasuta</em>',
    trust: [
      { icon: 'shield', text: 'Parim hind garanteeritud' },
      { icon: 'refresh', text: 'Tasuta tühistamine 48 h' },
      { icon: 'key', text: 'Ettemaksuta' }
    ],
    steps: ['Kuupäevad', 'Tuba', 'Teenused', 'Külaline', 'Kinnitus'],
    decrease: 'Vähenda', increase: 'Suurenda', included: 'Hinnas', inPackage: 'Paketi hinnas',
    optional: 'vabatahtlik', removeOffer: 'Eemalda',
    s1: { title: 'Millal sa saabud?', lead: 'Vali saabumise kuupäev, seejärel lahkumise kuupäev.', adults: 'Täiskasvanud', adultsHint: 'alates 13 a', children: 'Lapsed', childrenHint: 'kuni 12 a' },
    s2: { title: 'Vali tuba', lead: 'Hinnad kogu viibimise eest, hommikusöök hinnas.' },
    s3: { title: 'Lisateenused', lead: 'Tee puhkus eriliseks — kõike saab muuta ka pärast broneerimist.' },
    s4: {
      title: 'Külalise andmed', lead: 'Sellele e-postile saadame broneeringu kinnituse.',
      firstName: 'Eesnimi', lastName: 'Perekonnanimi', email: 'E-post', emailHint: 'Näiteks anna@mail.ee',
      phone: 'Telefon', phoneHint: 'Koos riigikoodiga, nt +372 5123 4567',
      country: 'Riik', arrival: 'Saabumisaeg', comment: 'Soovid'
    },
    countries: ['Eesti', 'Soome', 'Läti', 'Leedu', 'Saksamaa', 'Rootsi', 'Poola', 'Muu riik'],
    arrivalLate: 'Pärast 23.00',
    s5: {
      title: 'Kontrolli broneeringut', lead: 'Kas kõik on õige? Tasumine saabumisel, ettemaksu pole vaja.',
      agree: 'Nõustun majareeglite ja isikuandmete töötlemisega',
      demoNote: 'See on demoleht: broneeringut ei saadeta kuhugi ja andmeid ei salvestata.'
    },
    back: 'Tagasi', next: 'Edasi', submit: 'Saada broneering',
    summary: { title: 'Sinu broneering', room: 'Tuba', dates: 'Kuupäevad', guests: 'Külalised', total: 'Kokku', notes: ['Tasumine saabumisel', 'Tasuta tühistamine 48 h'], details: 'Detailid' },
    thanks: {
      eyebrow: 'Broneering saadetud', title: 'Aitäh!',
      lead: 'Saime sinu broneeringu kätte ja kinnitame selle e-postiga tunni jooksul.',
      number: 'Broneeringu number',
      next: ['Vaata postkasti — kinnitus saabub tunni jooksul.', 'Päev enne saabumist saadame ukse koodi ja teejuhise.', 'Saabumispäeval kütame sauna, kui oled selle tellinud.'],
      ics: 'Lisa kalendrisse', home: 'Avalehele', demo: 'Demorežiim: broneeringut serverisse ei saadetud.'
    }
  },
  offers: {
    eyebrow: 'Eripakkumised',
    title: 'Põhjused tulla <em>mere äärde</em>',
    lead: 'Kingituste ja soodustustega paketid — ainult meie kodulehel broneerides.',
    save: 'säästad {sum}', cta: 'Broneeri pakett',
    gift: {
      eyebrow: 'Kinkekaart', title: 'Kingi <em>nädalavahetus mere ääres</em>',
      text: 'Kinkekaart mis tahes summale või kindlale paketile — kraftpaberist ümbrikus või e-postiga. Kehtib 12 kuud.',
      cta: 'Telli kinkekaart', card: 'Kinkekaart', subject: 'Merekivi kinkekaart'
    }
  },
  about: {
    eyebrow: 'Meist',
    title: 'Ajalooga maja <em>aastast 1934</em>',
    lead: 'Perekondlik külalistemaja vanas suvevillas. Kaheksa tuba, männid ümberringi ja meri viie minuti kaugusel.',
    story: {
      eyebrow: 'Ajalugu', title: 'Maja, mis on <em>näinud sajandit</em>',
      text: [
        'Merekivi — nii kutsus Anna siledat kivi, mille ta leidis rannast päeval, mil me seda maja esimest korda nägime. See kivi on siiani vastuvõtulaual ukse juures.',
        'Me ei tahtnud ehitada „järjekordset hotelli“. Tahtsime hoida vana suvila vaimu — põrandalaudade kriuksumist, vaigulõhna, verandat, kus juuakse teed päikeseloojanguni — ja lisada kõik, mida on vaja tõeliseks puhkuseks.'
      ],
      caption: 'Puidust suvilad — kuurordi hing alates 19. sajandist'
    },
    team: { eyebrow: 'Meeskond', title: 'Meid on <em>kolm</em> — ja oleme lähedal', lead: 'Väike maja tähendab, et sind teatakse nimepidi. Elame siin aasta ringi ja oleme alati kättesaadavad.' },
    contacts: {
      eyebrow: 'Kontakt', title: 'Kuidas meid <em>leida</em>',
      address: 'Aadress', phone: 'Telefon', email: 'E-post', emailHint: 'Vastame tunni jooksul',
      checkin: 'Saabumine ja lahkumine', checkinText: 'Saabumine alates {in}, lahkumine kuni {out}. Hiline saabumine — ukse koodiga.',
      howTo: 'Kuidas kohale jõuda',
      routes: [
        { icon: 'car', title: 'Autoga', text: 'Tallinnast 210 km, umbes 2,5 tundi mööda E20 maanteed. Tasuta parkimine hoovis.' },
        { icon: 'bus', title: 'Bussiga', text: 'Otsebussid Tallinnast ja Narvast. Peatus on 7-minutilise jalutuskäigu kaugusel.' },
        { icon: 'walk', title: 'Narvast', text: '14 km: taksoga või bussiga 15–20 minutit. Transfeer tellimisel.' }
      ],
      openMap: 'Ava Google Mapsis'
    },
    map: {
      title: 'Merekivi ümbruse skeem',
      desc: 'Külalistemaja männimetsas, rand 300 meetri kaugusel, promenaad, spaad ja Narva jõe suue. Narva linnus on 14 km lõuna pool.',
      sea: 'Narva laht', river: 'Narva jõgi', beach: 'Rand · 7,5 km', forest: 'Männimets', narva: 'Narva 14 km'
    },
    faq: { eyebrow: 'Küsimused', title: 'Korduma kippuvad <em>küsimused</em>', lead: 'Ei leidnud vastust? Helista või kirjuta — vastame tunni jooksul.' }
  },
  notfound: {
    title: 'Selle raja <em>uhtus laine minema</em>',
    text: 'Lehte ei leitud — võib-olla on see kolinud. Aga meri ja männid on alles.',
    home: 'Avalehele', rooms: 'Vaata tube'
  },
  data: {
    rooms: {
      pine: {
        name: 'Tuba „Mänd“', kicker: 'Standard · metsavaade',
        short: 'Hubane tuba kahele, aken männimetsa poole. Linane voodipesu, tammepõrand ja vaikus, mida on kuulda.',
        desc: [
          'Maja kõige intiimsem tuba: 18 m² heledat puitu ja pehmeid tekstiile. Queen-size voodi 160 cm, villased pleedid ja aken, kust männid sisse piiluvad.',
          'Siin on hea uinuda metsakohina saatel ja ärgata hommikusöögiks. „Männi“ toad asuvad esimesel korrusel ja neist pääseb otse aeda, seega on koeraga siin eriti mugav.'
        ],
        bed: 'Queen 160 cm', bedShort: 'voodi 160 cm', view: 'Männimets'
      },
      wave: {
        name: 'Tuba „Laine“', kicker: 'Kõrgema klassi · rõdu',
        short: 'Avar tuba rõduga ja merevaatega männide vahelt. Lugemistool, vann ja hommikumantlid.',
        desc: [
          '24 m² teisel korrusel: king-size voodi 180 cm, tugitool akna all ja oma rõdu, kust paistab männitüvede vahelt meri. Vannitoas on vann, hommikumantlid ja looduskosmeetika.',
          'Soovi korral lisame lapsele lisavoodi. Suvel on rõdu parim koht hommikukohviks.'
        ],
        bed: 'King 180 cm', bedShort: 'voodi 180 cm', view: 'Meri männide vahelt'
      },
      dune: {
        name: 'Peretuba „Luide“', kicker: 'Peretuba · kuni 4 külalist',
        short: 'Kaks tsooni, miniköök ja laste nurk. Tuba, kus jagub ruumi kõigile — täiskasvanutele, lastele ja koerale.',
        desc: [
          '34 m²: magamistuba 160 cm voodiga ja elutuba kahekohalise diivanvoodiga. Miniköögis on pliit, külmik ja nõud — lapse hommikusöögiks igal ajal.',
          'Võrevoodi, söögitool, raamatud ja lauamängud — tasuta. Jalgrattad kogu perele saad laenutada meilt.'
        ],
        bed: '160 cm + diivanvoodi', bedShort: '160 cm + diivan', view: 'Aed ja männid'
      },
      suite: {
        name: 'Sviit „Merekivi“', kicker: 'Sviit · oma saun',
        short: 'Meie parim tuba: oma saun, vabalt seisev vann, kamin ja merevaatega terrass.',
        desc: [
          '42 m² katusealuses kõrgete lagede ja avatud taladega. King-size voodi 180 cm, kamin, vann akna all ja oma soome saun.',
          'Terrassilt on näha merd. Õhtul saun, hommikul hommikusöök tuppa. Sviite on majas vaid üks, seetõttu broneeritakse see varakult.'
        ],
        bed: 'King 180 cm', bedShort: 'voodi 180 cm', view: 'Meri ja männid'
      }
    },
    amenities: {
      wifi: 'WiFi 300 Mbit/s', pine: 'Metsavaade', shower: 'Dušš', coffee: 'Kohvimasin ja tee', tv: 'Smart TV',
      desk: 'Töölaud', paw: 'Lemmikloom lubatud', door: 'Rõdu või terrass', wave: 'Merevaade', bath: 'Vann',
      robe: 'Hommikumantlid ja sussid', kitchen: 'Miniköök', kids: 'Kõik lastele', bike: 'Jalgrattad', sauna: 'Oma saun',
      flame: 'Kamin', breakfast: 'Hommikusöök hinnas', parking: 'Tasuta parkimine'
    },
    extras: {
      breakfast: { name: 'Hommikusöögibuffet', desc: 'Igal hommikul 8.00–10.30 verandal: pudrud, kohalik kohupiim, küpsetised, kohv.', unit: '' },
      roomBreakfast: { name: 'Hommikusöök tuppa', desc: 'Toome hommikusöögikorvi soovitud ajaks.', unit: '/ hommik' },
      sauna: { name: 'Puuküttega saun, 2 tundi', desc: 'Hoovisaun ainult sinu seltskonnale: rätikud, vihad ja taimetee.', unit: '/ seanss' },
      lateCheckout: { name: 'Hiline lahkumine kuni 15.00', desc: 'Ära kiirusta: veel üks jalutuskäik mere äärde enne teeleasumist.', unit: 'ühekordselt' },
      pet: { name: 'Lemmikloom', desc: 'Pesa, kausid ja käpparätik. Kuni kaks lemmiklooma, v.a sviit.', unit: '/ öö' },
      flowers: { name: 'Lilled ja vahuvein', desc: 'Kohaliku floristi kimp ja pudel vahuveini saabumiseks.', unit: 'ühekordselt' },
      bikes: { name: 'Jalgrattad', desc: 'Linnarattad koos kiivritega, on ka lasterattaid.', unit: '/ ööpäev, tk' }
    },
    offers: {
      romantic: {
        name: 'Romantiline nädalavahetus', kicker: 'Kahele',
        text: 'Kaks päeva ainult teile: oma sauna ja kaminaga sviit, lilled ja vahuvein saabumisel, hommikusöök voodisse ja pühapäeval ei mingit kiirustamist.',
        includes: ['2 ööd saunaga sviidis „Merekivi“', 'Lillekimp ja pudel vahuveini', 'Hommikusöök tuppa mõlemal hommikul', 'Hiline lahkumine kuni 15.00', '10% soodustus majutusele'],
        terms: 'Alates 2 ööst, reedel ja laupäeval. Kehtib aasta ringi, v.a pühad.',
        badge: '−10%', badgeText: 'ja kingitused', per: '2 öö eest kahele'
      },
      family: {
        name: 'Pere puhkus', kicker: 'Perele',
        text: 'Muretu puhkus mere ääres: avar tuba miniköögiga, jalgrattad kogu perele ja neljas öö kingituseks.',
        includes: ['Peretuba „Luide“ kuni 4 külalisele', 'Iga 4. öö — tasuta', 'Jalgrattad kogu perele', 'Võrevoodi ja söögitool', 'Alla 6-aastased lapsed tasuta'],
        terms: 'Alates 3 ööst. Tasuta öö alates 4 öö broneerimisel.',
        badge: '4 = 3', badgeText: 'öö kingituseks', per: '4 öö eest'
      },
      early: {
        name: 'Varajane broneerimine', kicker: 'Neile, kes planeerivad',
        text: 'Broneeri vähemalt 60 päeva ette ja saad 15% soodustust mis tahes toale. Parim viis suvised kuupäevad kindlustada.',
        includes: ['−15% majutusele mis tahes toas', 'Kehtib kõigil kuupäevadel, ka suvel', 'Tasuta tühistamine 14 päeva ette', 'Lisa julgelt teenuseid'],
        terms: 'Saabumine mitte varem kui 60 päeva pärast broneerimist. Ei liitu teiste pakettidega.',
        badge: '−15%', badgeText: '60 päeva ette', per: '/ öö'
      }
    },
    reviews: [
      { name: 'Marina K.', from: 'Tallinn', room: '„Laine“', date: 'oktoober 2026', text: 'Ärkasime mere ja mändide kohina saatel ning magasime esimest korda üle aasta tõeliselt välja. Õhtul saun, hommikul soojad kardemonisaiad. Tuleme suvel tagasi!' },
      { name: 'Jaan T.', from: 'Tartu', room: '„Mänd“', date: 'september 2026', text: 'Väga hubane ja laitmatult puhas. Rannani on paar minutit mööda metsarada. Hommikusöök on omaette armastus: kohalik kohupiim, rukkileib ja päris kohv.' },
      { name: 'Laura ja Mikko', from: 'Helsingi', room: 'Sviit', date: 'august 2026', text: 'Oma saun toas oli reisi parim osa. Vaikne, stiilne ja pererahvas soovitas ranniku parimaid kohti. Broneerisime otse — tuli soodsam.' },
      { name: 'Olga ja Sergei', from: 'Riia', room: '„Luide“', date: 'juuli 2026', text: 'Lastel oli vabadust küllaga: meri lähedal, jalgrattad, toas kõik beebi jaoks olemas. Ja meie korgit võeti vastu nagu pereliiget — tema oli kõige õnnelikum.' },
      { name: 'Andres P.', from: 'Pärnu', room: '„Mänd“', date: 'märts 2026', text: 'Tulime koeraga ja tundsime, et meid oodati: pesa, kausid ja maiused olid juba toas. Märtsikuine meri ja tühi rand on omaette nauding.' },
      { name: 'Katrin M.', from: 'Berliin', room: '„Laine“', date: 'juuni 2026', text: 'Kogu Baltikumi reisi parim hommikusöök, rõdu merevaatega ja väga soe pererahvas. Tuleme kindlasti tagasi.' }
    ],
    nearby: [
      { name: 'Rand', text: '7,5 km heledat liiva Narva lahe ääres — üks Eesti pikimaid randu.', dist: '300 m', time: '4 min jalgsi', mode: 'walk', image: 'near_beach' },
      { name: 'Männimetsa rajad', text: 'Mets algab väravast: hommikused jooksud, mustikad juulis, seened septembris.', dist: '50 m', time: '1 min jalgsi', mode: 'walk', image: 'near_trail' },
      { name: 'Promenaad', text: 'Mereäärne promenaad kohvikute, mänguväljakute ja parimate päikeseloojangutega.', dist: '450 m', time: '6 min jalgsi', mode: 'walk', image: 'near_promenade' },
      { name: 'Spaad', text: 'Kuurordi basseinid, saunad ja protseduurid — vihmase päeva jaoks.', dist: '1,2 km', time: '15 min jalgsi', mode: 'walk', image: 'near_spa' },
      { name: 'Jõesuu ja tuletorn', text: 'Koht, kus Narva jõgi kohtub merega: kalurid, kajakad ja vaiksed päikesetõusud.', dist: '2,4 km', time: '10 min rattaga', mode: 'bike', image: 'near_lighthouse' },
      { name: 'Narva linnus', text: 'Keskaegne Hermanni linnus Narva jõe kaldal ja jalutuskäik jõepromenaadil.', dist: '14 km', time: '20 min autoga', mode: 'car', image: 'near_castle' }
    ],
    why: [
      { icon: 'wave', title: 'Rand 300 meetri kaugusel', text: 'Rada läbi männimetsa viib otse mere äärde. Rannarätikud ja pleedid saad meilt.' },
      { icon: 'pine', title: 'Männimets ümberringi', text: 'Õhk lõhnab okaste ja mere järele ning vaikus on siin maja peamine teenus.' },
      { icon: 'sauna', title: 'Puuküttega saun', text: 'Päris soome saun hoovis — vihtade, taimetee ja külma veega tünniga.' },
      { icon: 'breakfast', title: 'Hommikusöök hinnas', text: 'Pudrud, kohalik kohupiim, rukkileib, meie ahjust küpsetised ja hea kohv.' },
      { icon: 'paw', title: 'Lemmikloomad lubatud', text: 'Koerad ja kassid on oodatud: pesa, kausid ja maiused ootavad toas.' },
      { icon: 'parking', title: 'Tasuta parkimine', text: 'Igale külalisele koht hoovis ja elektriauto laadija.' }
    ],
    faq: [
      { q: 'Mis kell on saabumine ja lahkumine?', a: 'Saabumine alates 15.00, lahkumine kuni 12.00. Kui tuba on vaba, majutame varem tasuta. Hiline lahkumine kuni 15.00 — 25 €.' },
      { q: 'Kas võib tulla lemmikloomaga?', a: 'Jah, koerte ja kassidega — kõigis tubades peale sviidi. Kuni kaks lemmiklooma, 15 € öö. Pesa, kausid ja käpparätik on meilt.' },
      { q: 'Kas parkimine on olemas?', a: 'Jah, tasuta parkimine hoovis, kohta pole vaja broneerida. Olemas on ka elektriauto laadimisjaam (Type 2).' },
      { q: 'Millised on tühistamistingimused?', a: 'Tasuta tühistamine kuni 48 tundi enne saabumist. Hilisemal tühistamisel peame kinni esimese öö hinna. Varajase broneeringu puhul on tühistamine tasuta kuni 14 päeva ette.' },
      { q: 'Kas hommikusöök on hinnas?', a: 'Jah, hommikusöögibuffet 8.00–10.30 sisaldub kõigis hindades. Hommikusöök tuppa — 9 € hommik.' },
      { q: 'Kuidas majutuse eest tasuda?', a: 'Kodulehel broneerimine on ettemaksuta: tasumine saabumisel kaardi või sularahaga. Arve ettevõttele — soovi korral.' },
      { q: 'Kas võib tulla lastega?', a: 'Muidugi. Alla 6-aastased lapsed ilma eraldi voodikohata on tasuta. Võrevoodi ja söögitool on soovi korral tasuta.' },
      { q: 'Kuidas teieni jõuda?', a: 'Autoga Tallinnast umbes 2,5 tundi (210 km). Bussiga otse Narva-Jõesuusse või Narva kaudu, sealt 15 minutit taksoga. Transfeeri korraldame soovi korral.' }
    ],
    team: [
      { name: 'Anna Kukk', role: 'Perenaine', text: 'Võtab sind vastu, pakub teed ja räägib, kus on täna kõige ilusam päikeseloojang.' },
      { name: 'Martin Kukk', role: 'Saunameister ja restauraator', text: 'Taastas oma kätega 1934. aasta veranda ja kütab sauna vanade reeglite järgi.' },
      { name: 'Tiiu Saar', role: 'Hommikusöögid ja küpsetised', text: 'Tema kardemonisaiad on põhjus, miks külalised õigel ajal ärkavad.' }
    ],
    timeline: [
      { year: '1934', text: 'Narva kaupmees ehitab suvevilla Hungerburgi kuurordi männimetsa — nii kutsuti tollal Narva-Jõesuud.' },
      { year: '1960ndad', text: 'Villast saab puhkekodu: siin veedavad suve Kreenholmi manufaktuuri töötajate pered.' },
      { year: '2019', text: 'Anna ja Martin ostavad tühjalt seisnud maja ning restaureerivad seda kaks aastat, säilitades männipõrandad, veranda ja nikerdatud aknapiirded.' },
      { year: '2021', text: 'Merekivi võtab vastu esimesed külalised: 8 tuba, saun hoovis ja hommikusöögid verandal.' },
      { year: '2025', text: 'Lisanduvad oma saunaga sviit ja elektriautode laadimisjaam.' }
    ],
    insta: alt.insta,
    alt: alt.alt
  },
  js: {
    checkin: 'Saabumine', checkout: 'Lahkumine', choose: 'Vali kuupäev',
    nights: { one: 'öö', other: 'ööd' },
    guests: { one: 'külaline', other: 'külalist' },
    adults: { one: 'täiskasvanu', other: 'täiskasvanut' },
    children: { one: 'laps', other: 'last' },
    prevMonth: 'Eelmine kuu', nextMonth: 'Järgmine kuu',
    busy: 'hõivatud', free: 'vaba', selected: 'valitud', past: 'pole saadaval',
    pickCheckin: 'Vali saabumise kuupäev', pickCheckout: 'Nüüd vali lahkumise kuupäev',
    rangeBusy: 'Valitud vahemikus on hõivatud päevi — vali teised kuupäevad.',
    weekday: 'tööpäev', weekend: 'R–L', season: 'kõrghooaeg',
    ota: 'Portaalides', save: 'Sinu sääst — {sum}', discount: 'Soodustus', freeNight: 'Öö kingituseks',
    total: 'Kokku', nightsFor: '{n} {nights} eest', perNight: 'öö',
    available: 'Sinu kuupäevadel vaba', unavailable: 'Nendel kuupäevadel hõivatud', capacity: 'Mahutab kuni {n} külalist',
    pickDatesFirst: 'Vali esmalt kuupäevad',
    err: {
      dates: 'Vali saabumise ja lahkumise kuupäev.', room: 'Vali tuba.',
      roomBusy: 'See tuba on valitud kuupäevadel hõivatud — vali teine tuba või muuda kuupäevi.',
      capacity: 'See tuba ei mahuta nii palju külalisi.',
      firstName: 'Sisesta eesnimi.', lastName: 'Sisesta perekonnanimi.',
      email: 'Sisesta korrektne e-posti aadress, nt anna@mail.ee.',
      phone: 'Sisesta telefon koos riigikoodiga, nt +372 5123 4567.',
      agree: 'Kinnita nõusolek reeglitega.', fix: 'Kontrolli märgitud välju.'
    },
    review: { dates: 'Kuupäevad', room: 'Tuba', guests: 'Külalised', extras: 'Teenused', guest: 'Külaline', edit: 'Muuda', none: 'Lisateenusteta', total: 'Kokku tasumisele saabumisel' },
    thanksName: 'Aitäh, {name}!',
    offer: {
      applied: 'Pakett „{name}“', early: '15% varajase broneerimise soodustus on rakendatud.',
      earlyNo: 'Soodustus kehtib saabumisel alates {date} — vali hilisemad kuupäevad.',
      familyMore: 'Lisa veel {n} — ja üks öö on kingituseks.', familyOk: 'Öö kingituseks on rakendatud.',
      romantic: 'Paketi kingitused on broneeringule lisatud.', minNights: 'Pakett kehtib alates {n} ööst.'
    },
    lightboxCount: '{i} / {n}',
    icsTitle: 'Merekivi — majutus', icsDesc: 'Broneering {no}. Saabumine alates {in}, lahkumine kuni {out}.'
  }
};
