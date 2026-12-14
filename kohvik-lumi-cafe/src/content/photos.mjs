// Фото с Unsplash (лицензия Unsplash: бесплатно для коммерческого использования).
// Только ID вида `1515823662972-da6a2e4d3002` → https://images.unsplash.com/photo-<ID>
// Каждый URL проверяется командой `npm run check:images`.

export const photos = {
  heroMain: {
    id: '1515823662972-da6a2e4d3002',
    alt: {
      ru: 'Круассаны и капучино с латте-артом на столе',
      et: 'Croissant’id ja latte-kunstiga cappuccino laual',
      en: 'Croissants and a cappuccino with latte art on the table',
    },
  },
  heroSmall: {
    id: '1509365465985-25d11c17e812',
    alt: {
      ru: 'Булочки с корицей, присыпанные сахаром',
      et: 'Suhkruga üle puistatud kaneelirullid',
      en: 'Cinnamon rolls dusted with sugar',
    },
  },
  bakeryHands: {
    id: '1517686469429-8bdb88b9f907',
    alt: {
      ru: 'Пекарь вымешивает тесто на посыпанном мукой столе',
      et: 'Pagar sõtkub tainast jahusel laual',
      en: 'A baker kneading dough on a floured table',
    },
  },
  bakeryShelf: {
    id: '1517433670267-08bbd4be890f',
    alt: {
      ru: 'Витрина пекарни с хлебом и булочками',
      et: 'Pagariäri vitriin leibade ja saiakestega',
      en: 'Bakery display with loaves and buns',
    },
  },
  visitStreet: {
    id: '1671371651248-83efd5eede50',
    alt: {
      ru: 'Меловая доска «Cafe open» на заснеженной улице',
      et: 'Kriiditahvel „Cafe open“ lumisel tänaval',
      en: 'A “Cafe open” chalkboard on a snowy street',
    },
  },
  ctaWindow: {
    id: '1573987033487-f2cf1a9ffd34',
    alt: {
      ru: 'Чашка кофе у окна, за которым идёт снег',
      et: 'Kohvitass akna all, väljas sajab lund',
      en: 'A cup of coffee by a window with snow falling outside',
    },
  },
  bookingTable: {
    id: '1445116572660-236099ec97a0',
    alt: {
      ru: 'Круглый столик у окна с френч-прессом и чашками',
      et: 'Ümmargune laud akna all prantsuse kohvikannu ja tassidega',
      en: 'A round table by the window with a French press and cups',
    },
  },
  cateringHero: {
    id: '1511795409834-ef04bbd61622',
    alt: {
      ru: 'Длинный праздничный стол с цветами и бокалами',
      et: 'Pikk peolaud lillede ja klaasidega',
      en: 'A long celebration table with flowers and glasses',
    },
  },
  cateringCoffee: {
    id: '1640211172112-fb6259c74953',
    alt: {
      ru: 'Свежие круассаны и бутылка молока для кофе-брейка',
      et: 'Värsked croissant’id ja piimapudel kohvipausiks',
      en: 'Fresh croissants and a bottle of milk for a coffee break',
    },
  },
  cateringBuffet: {
    id: '1478145046317-39f10e56b5e9',
    alt: {
      ru: 'Фуршетная тарелка: сыры, инжир, яйца и оливки',
      et: 'Peolaua vaagen: juustud, viigimarjad, munad ja oliivid',
      en: 'Buffet platter with cheeses, figs, eggs and olives',
    },
  },
  cateringParty: {
    id: '1530062845289-9109b2c9c868',
    alt: {
      ru: 'Гости за праздничным столом с закусками',
      et: 'Külalised suupistetega peolaua ääres',
      en: 'Guests at a party table with appetisers',
    },
  },
  cateringCake: {
    id: '1586985289688-ca3cf47d3e6e',
    alt: {
      ru: 'Кондитер украшает торт кремом',
      et: 'Kondiiter kaunistab torti kreemiga',
      en: 'A pastry chef decorating a cake with cream',
    },
  },
  cateringBreakfast: {
    id: '1504754524776-8f4f37790ca0',
    alt: {
      ru: 'Стол с завтраками на большую компанию',
      et: 'Hommikusöögilaud suurele seltskonnale',
      en: 'A breakfast spread for a large group',
    },
  },
  contactsWinter: {
    id: '1606423203230-2d64c7acd38e',
    alt: {
      ru: 'Витрина кафе зимой, украшенная ёлками и гирляндами',
      et: 'Kohviku vitriin talvel kuuskede ja tulukestega',
      en: 'A café window in winter decorated with fir trees and lights',
    },
  },
};

// Галерея на главной (порядок = порядок в сетке)
export const gallery = [
  {
    id: '1445116572660-236099ec97a0', size: 'tall',
    alt: { ru: 'Столик у окна с френч-прессом', et: 'Laud akna all prantsuse kohvikannuga', en: 'Window table with a French press' },
  },
  {
    id: '1517433670267-08bbd4be890f', size: 'wide',
    alt: { ru: 'Витрина с хлебом и выпечкой', et: 'Vitriin leiva ja küpsetistega', en: 'Display of bread and pastries' },
  },
  {
    id: '1541167760496-1628856ab772', size: '',
    alt: { ru: 'Бариста рисует латте-арт', et: 'Barista teeb latte-kunsti', en: 'Barista pouring latte art' },
  },
  {
    id: '1509440159596-0249088772ff', size: '',
    alt: { ru: 'Ржаной хлеб с колосьями пшеницы', et: 'Rukkileib nisupeadega', en: 'Rye loaves with ears of wheat' },
  },
  {
    id: '1504754524776-8f4f37790ca0', size: 'wide',
    alt: { ru: 'Завтраки на большом столе', et: 'Hommikusöögid suurel laual', en: 'Breakfast dishes on a big table' },
  },
  {
    id: '1501339847302-ac426a4a7cbb', size: '',
    alt: { ru: 'Тёплый свет ламп в зале кафе', et: 'Lampide soe valgus kohvikusaalis', en: 'Warm lamplight in the café' },
  },
  {
    id: '1517686469429-8bdb88b9f907', size: '',
    alt: { ru: 'Замешиваем тесто на утро', et: 'Sõtkume hommikuks tainast', en: 'Kneading dough for the morning' },
  },
  {
    id: '1606423203230-2d64c7acd38e', size: 'wide',
    alt: { ru: 'Зимняя витрина кафе', et: 'Kohviku talvine vitriin', en: 'The café window in winter' },
  },
];
