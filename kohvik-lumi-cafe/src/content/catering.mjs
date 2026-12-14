// Кейтеринг: пакеты и частые вопросы (RU / ET / EN)

export const packages = [
  {
    id: 'coffee', photo: 'cateringCoffee', price: 6.5, unit: 'guest', minGuests: 10,
    name: { ru: 'Кофе-брейк', et: 'Kohvipaus', en: 'Coffee break' },
    text: {
      ru: 'Для совещаний, тренингов и утренних встреч.',
      et: 'Koosolekuteks, koolitusteks ja hommikusteks kohtumisteks.',
      en: 'For meetings, trainings and morning get-togethers.',
    },
    items: {
      ru: ['Кофе и чай без ограничений', 'Мини-круассаны и булочки', 'Печенье и свежие фрукты', 'Посуда и сервировка'],
      et: ['Kohv ja tee piiramatult', 'Minicroissant’id ja saiakesed', 'Küpsised ja värsked puuviljad', 'Nõud ja serveerimine'],
      en: ['Unlimited coffee and tea', 'Mini croissants and buns', 'Cookies and fresh fruit', 'Tableware and setup'],
    },
  },
  {
    id: 'buffet', photo: 'cateringBuffet', price: 14, unit: 'guest', minGuests: 15,
    name: { ru: 'Фуршет', et: 'Peolaud', en: 'Buffet' },
    text: {
      ru: 'Корпоративы, открытия, презентации и юбилеи.',
      et: 'Firmapeod, avamised, esitlused ja juubelid.',
      en: 'Company parties, openings, launches and anniversaries.',
    },
    items: {
      ru: ['Канапе и мини-киши', 'Пирожки прямо из печи', 'Сырная и овощная тарелки', 'Мини-десерты от пекарни'],
      et: ['Kanapeed ja minikišid', 'Pirukad otse ahjust', 'Juustu- ja köögiviljavaagen', 'Pagarikoja minidesserdid'],
      en: ['Canapés and mini quiches', 'Pirozhki fresh from the oven', 'Cheese and vegetable platters', 'Mini desserts from our bakery'],
    },
  },
  {
    id: 'party', photo: 'cateringParty', price: 24, unit: 'guest', minGuests: 15, featured: true,
    name: { ru: 'Праздник в Lumi', et: 'Pidu Lumis', en: 'Party at Lumi' },
    text: {
      ru: 'Закрытое мероприятие в нашем зале до 40 гостей.',
      et: 'Kinnine üritus meie saalis kuni 40 külalisele.',
      en: 'A private event in our hall for up to 40 guests.',
    },
    items: {
      ru: ['Зал на весь вечер', 'Банкетное меню из 3 подач', 'Торт от нашей пекарни', 'Декор и ведущий по запросу'],
      et: ['Saal terveks õhtuks', 'Kolmekäiguline peomenüü', 'Tort meie pagarikojast', 'Kaunistus ja õhtujuht soovi korral'],
      en: ['The hall for the whole evening', 'Three-course party menu', 'A cake from our bakery', 'Decor and host on request'],
    },
  },
  {
    id: 'cake', photo: 'cateringCake', price: 38, unit: 'kg', minGuests: 1,
    name: { ru: 'Торты на заказ', et: 'Tellimustordid', en: 'Custom cakes' },
    text: {
      ru: 'Медовик, наполеон, шоколадный — к любому поводу.',
      et: 'Meekook, Napoleon, šokolaaditort – igaks puhuks.',
      en: 'Honey cake, Napoleon, chocolate — for any occasion.',
    },
    items: {
      ru: ['Заказ за 48 часов', 'Надпись и декор бесплатно', 'Безглютеновые варианты', 'Доставка вместе с заказом'],
      et: ['Tellimine 48 tundi ette', 'Kiri ja kaunistus tasuta', 'Gluteenivabad valikud', 'Kohaletoomine koos tellimusega'],
      en: ['Order 48 hours ahead', 'Lettering and decor free', 'Gluten-free options', 'Delivered with your order'],
    },
  },
];

export const steps = [
  {
    icon: 'send',
    title: { ru: 'Заявка', et: 'Päring', en: 'Request' },
    text: {
      ru: 'Оставьте заявку на сайте или позвоните нам.',
      et: 'Saada päring veebis või helista meile.',
      en: 'Send a request online or give us a call.',
    },
  },
  {
    icon: 'list',
    title: { ru: 'Меню и смета', et: 'Menüü ja pakkumine', en: 'Menu and quote' },
    text: {
      ru: 'В течение рабочего дня пришлём меню и точную стоимость.',
      et: 'Saadame tööpäeva jooksul menüü ja täpse hinna.',
      en: 'Within one working day you get a menu and an exact price.',
    },
  },
  {
    icon: 'check',
    title: { ru: 'Подтверждение', et: 'Kinnitus', en: 'Confirmation' },
    text: {
      ru: 'Предоплата 30%. Компаниям выставляем счёт.',
      et: 'Ettemaks 30%. Ettevõtetele esitame arve.',
      en: '30% prepayment. Companies receive an invoice.',
    },
  },
  {
    icon: 'truck',
    title: { ru: 'Доставка и сервировка', et: 'Kohaletoomine ja serveerimine', en: 'Delivery and setup' },
    text: {
      ru: 'Привезём, накроем и уберём после мероприятия.',
      et: 'Toome kohale, katame laua ja koristame pärast üritust.',
      en: 'We deliver, set up and clear away afterwards.',
    },
  },
];

export const faq = [
  {
    q: { ru: 'За сколько дней нужно заказывать?', et: 'Kui palju ette tuleb tellida?', en: 'How far ahead should I order?' },
    a: {
      ru: 'Кофе-брейк — за 2 дня, фуршет и праздник — за 5–7 дней, торт — за 48 часов. Срочные заказы выполняем по возможности — просто позвоните.',
      et: 'Kohvipausi 2 päeva, peolaua ja peo 5–7 päeva ning tordi 48 tundi ette. Kiireid tellimusi täidame võimaluse korral – helista meile.',
      en: 'Coffee breaks 2 days ahead, buffets and parties 5–7 days, cakes 48 hours. We handle rush orders when we can — just call us.',
    },
  },
  {
    q: { ru: 'Есть ли веганские и безглютеновые блюда?', et: 'Kas on vegan- ja gluteenivabu roogi?', en: 'Do you have vegan and gluten-free options?' },
    a: {
      ru: 'Да. В любом пакете часть позиций можно заменить на веганские или безглютеновые без доплаты.',
      et: 'Jah. Igas paketis saab osa roogi asendada vegan- või gluteenivabadega ilma lisatasuta.',
      en: 'Yes. Any package can include vegan or gluten-free swaps at no extra cost.',
    },
  },
  {
    q: { ru: 'Куда вы доставляете?', et: 'Kuhu te kohale toote?', en: 'Where do you deliver?' },
    a: {
      ru: 'По Нарве — бесплатно при заказе от 150 €. В Нарва-Йыэсуу и Силламяэ — 15 €.',
      et: 'Narvas tasuta alates 150 € tellimusest. Narva-Jõesuusse ja Sillamäele 15 €.',
      en: 'Free within Narva for orders over €150. Narva-Jõesuu and Sillamäe — €15.',
    },
  },
  {
    q: { ru: 'Как оплатить?', et: 'Kuidas saab maksta?', en: 'How do I pay?' },
    a: {
      ru: 'Компаниям выставляем счёт, частные клиенты платят картой или переводом. Предоплата — 30%.',
      et: 'Ettevõtetele esitame arve, eraisikud maksavad kaardi või ülekandega. Ettemaks on 30%.',
      en: 'Companies receive an invoice; private clients pay by card or bank transfer. Prepayment is 30%.',
    },
  },
];
