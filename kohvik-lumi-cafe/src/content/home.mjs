// Контент главной: бизнес-ланч недели, «Сегодня в меню», отзывы.
// Блюда берутся из меню по ID (src/content/menu.mjs).

// Бизнес-ланч: понедельник … пятница
export const lunchWeek = [
  { soup: 's-borscht', main: 'm-chicken' },
  { soup: 's-pumpkin', main: 'm-meatballs' },
  { soup: 's-chicken', main: 'm-pork' },
  { soup: 's-goulash', main: 'm-pasta' },
  { soup: 's-pea', main: 'm-salmon' },
];

// «Сегодня в меню»: понедельник … воскресенье
export const todaySpecials = [
  { breakfast: 'b-syrniki', soup: 's-borscht', bake: 'p-cinnamon', drink: 'd-seabuckthorn' },
  { breakfast: 'b-shakshuka', soup: 's-pumpkin', bake: 'p-cardamom', drink: 'd-raf' },
  { breakfast: 'b-benedict', soup: 's-chicken', bake: 'p-pirozhki', drink: 'd-cocoa' },
  { breakfast: 'b-blini', soup: 's-goulash', bake: 'p-applepie', drink: 'd-matcha' },
  { breakfast: 'b-avotoast', soup: 's-pea', bake: 'p-blueberry', drink: 'd-filter' },
  { breakfast: 'b-pancakes', soup: 's-minestrone', bake: 'p-kringel', drink: 'd-mors' },
  { breakfast: 'b-omelette', soup: 's-lentil', bake: 'p-croissant', drink: 'd-oatlatte' },
];

// Демонстрационные отзывы
export const reviews = [
  {
    name: { ru: 'Анна К.', et: 'Anna K.', en: 'Anna K.' },
    note: { ru: 'завтрак в субботу', et: 'laupäevane hommikusöök', en: 'Saturday breakfast' },
    text: {
      ru: 'Лучшие сырники в Нарве! Пришли на завтрак, а остались до обеда — так уютно. Отдельное спасибо за кардамонные булочки.',
      et: 'Narva parimad sõrnikud! Tulime hommikusöögile ja jäime lõunani – nii hubane. Eriline aitäh kardemonisaiade eest.',
      en: 'The best syrniki in Narva! We came for breakfast and stayed until lunch — it’s that cosy. Extra thanks for the cardamom knots.',
    },
    stars: 5,
  },
  {
    name: { ru: 'Кристьян Т.', et: 'Kristjan T.', en: 'Kristjan T.' },
    note: { ru: 'бизнес-ланч', et: 'ärilõuna', en: 'business lunch' },
    text: {
      ru: 'Хожу сюда на обед почти каждый день: быстро, вкусно и по-честному по цене. Суп всегда горячий, порции большие.',
      et: 'Käin siin peaaegu iga päev lõunal: kiire, maitsev ja aus hind. Supp on alati kuum ja portsjonid suured.',
      en: 'I have lunch here almost every day: quick, tasty and fairly priced. The soup is always hot and the portions are big.',
    },
    stars: 5,
  },
  {
    name: { ru: 'Лаура М.', et: 'Laura M.', en: 'Laura M.' },
    note: { ru: 'кофе-брейк для офиса', et: 'kontori kohvipaus', en: 'office coffee break' },
    text: {
      ru: 'Заказали кофе-брейк на совещание — всё привезли вовремя, круассаны были ещё тёплые. Коллеги уже просят повторить.',
      et: 'Tellisime koosolekule kohvipausi – kõik toodi õigel ajal ja croissant’id olid veel soojad. Kolleegid küsivad juba kordust.',
      en: 'We ordered a coffee break for a team meeting — everything arrived on time and the croissants were still warm. The team wants a repeat.',
    },
    stars: 5,
  },
  {
    name: { ru: 'Ольга и Сергей', et: 'Olga ja Sergei', en: 'Olga & Sergei' },
    note: { ru: 'день рождения дочки', et: 'tütre sünnipäev', en: 'daughter’s birthday' },
    text: {
      ru: 'Отмечали в Lumi день рождения дочки. Торт из их пекарни — шедевр, а ребята помогли со всем, от шаров до музыки.',
      et: 'Tähistasime Lumis tütre sünnipäeva. Nende pagarikoja tort oli meistriteos ja meeskond aitas kõigega – õhupallidest muusikani.',
      en: 'We celebrated our daughter’s birthday at Lumi. The cake from their bakery was a masterpiece, and the team helped with everything from balloons to music.',
    },
    stars: 5,
  },
];
