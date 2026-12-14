// Меню: категории и блюда (RU / ET / EN).
// badges: 'vegan' | 'gf' (без глютена) | 'spicy'
// portion: { v: число, u: 'g' | 'ml' }
// photo: ID фото на images.unsplash.com

export const categories = [
  {
    id: 'breakfast', icon: 'sun',
    name: { ru: 'Завтраки', et: 'Hommikusöök', en: 'Breakfast' },
    desc: { ru: 'Весь день — с открытия до закрытия', et: 'Kogu päeva – avamisest sulgemiseni', en: 'All day — from opening till closing' },
  },
  {
    id: 'soups', icon: 'bowl',
    name: { ru: 'Супы', et: 'Supid', en: 'Soups' },
    desc: { ru: 'Варим каждое утро', et: 'Keedame igal hommikul', en: 'Made fresh every morning' },
  },
  {
    id: 'mains', icon: 'plate',
    name: { ru: 'Горячее', et: 'Pearoad', en: 'Mains' },
    desc: { ru: 'Сытно и по-домашнему', et: 'Toekalt ja kodusel moel', en: 'Hearty and home-style' },
  },
  {
    id: 'bakery', icon: 'croissant',
    name: { ru: 'Выпечка', et: 'Küpsetised', en: 'Bakery' },
    desc: { ru: 'Из нашей печи, каждый день', et: 'Meie ahjust, iga päev', en: 'From our oven, every day' },
  },
  {
    id: 'drinks', icon: 'cup',
    name: { ru: 'Напитки', et: 'Joogid', en: 'Drinks' },
    desc: { ru: 'Кофе местной обжарки и домашние лимонады', et: 'Kohalikult röstitud kohv ja kodused limonaadid', en: 'Locally roasted coffee and home-made lemonades' },
  },
];

export const dishes = [
  // ── Завтраки ───────────────────────────────────────────────
  {
    id: 'b-syrniki', cat: 'breakfast', photo: '1675540212407-a67ab877c418', price: 6.2, portion: { v: 220, u: 'g' }, badges: ['gf'],
    name: { ru: 'Сырники со сметаной', et: 'Sõrnikud hapukoorega', en: 'Syrniki with sour cream' },
    desc: {
      ru: 'Из домашнего творога на рисовой муке, с ягодами и сметаной',
      et: 'Kodusest kohupiimast riisijahuga, marjade ja hapukoorega',
      en: 'Farmer’s cheese pancakes made with rice flour, berries and sour cream',
    },
  },
  {
    id: 'b-porridge', cat: 'breakfast', photo: '1517673400267-0251440c45dc', price: 4.5, portion: { v: 300, u: 'g' }, badges: ['vegan'],
    name: { ru: 'Овсяная каша на овсяном молоке', et: 'Kaerapuder kaerajoogiga', en: 'Oat porridge with oat milk' },
    desc: {
      ru: 'Со свежими ягодами, киви и кленовым сиропом',
      et: 'Värskete marjade, kiivi ja vahtrasiirupiga',
      en: 'With fresh berries, kiwi and maple syrup',
    },
  },
  {
    id: 'b-shakshuka', cat: 'breakfast', photo: '1590412200988-a436970781fa', price: 7.4, portion: { v: 350, u: 'g' }, badges: ['spicy'],
    name: { ru: 'Шакшука', et: 'Šakšuka', en: 'Shakshuka' },
    desc: {
      ru: 'Яйца, томлённые в пряном соусе из томатов и перца, хлеб на закваске',
      et: 'Vürtsikas tomati-paprikakastmes hautatud munad, juuretisega leib',
      en: 'Eggs baked in a spiced tomato and pepper sauce, sourdough bread',
    },
  },
  {
    id: 'b-benedict', cat: 'breakfast', photo: '1608039829572-78524f79c4c7', price: 8.9, portion: { v: 280, u: 'g' }, badges: [],
    name: { ru: 'Яйца Бенедикт с лососем', et: 'Munad Benedict lõhega', en: 'Eggs Benedict with salmon' },
    desc: {
      ru: 'Бриошь, яйца пашот, слабосолёный лосось и голландский соус',
      et: 'Brioš, poššeeritud munad, kergsoolatud lõhe ja hollandi kaste',
      en: 'Brioche, poached eggs, cured salmon and hollandaise',
    },
  },
  {
    id: 'b-avotoast', cat: 'breakfast', photo: '1513442542250-854d436a73f2', price: 7.2, portion: { v: 250, u: 'g' }, badges: [],
    name: { ru: 'Тост с авокадо и яйцом пашот', et: 'Avokaadoröst poššeeritud munaga', en: 'Avocado toast with a poached egg' },
    desc: {
      ru: 'Ржаной хлеб на закваске, авокадо, яйцо пашот, брокколи и кунжут',
      et: 'Juuretisega rukkileib, avokaado, poššeeritud muna, brokoli ja seesam',
      en: 'Rye sourdough, avocado, poached egg, broccoli and sesame',
    },
  },
  {
    id: 'b-blini', cat: 'breakfast', photo: '1673646961466-2a6cf9b55f0b', price: 5.9, portion: { v: 250, u: 'g' }, badges: [],
    name: { ru: 'Блинчики с клубникой', et: 'Pannkoogid maasikatega', en: 'Crêpes with strawberries' },
    desc: {
      ru: 'Тонкие блины, клубника, персик, банан и взбитые сливки',
      et: 'Õhukesed pannkoogid, maasikad, virsik, banaan ja vahukoor',
      en: 'Thin crêpes, strawberries, peach, banana and whipped cream',
    },
  },
  {
    id: 'b-pancakes', cat: 'breakfast', photo: '1506084868230-bb9d95c24759', price: 6.4, portion: { v: 230, u: 'g' }, badges: ['gf'],
    name: { ru: 'Безглютеновые панкейки', et: 'Gluteenivabad pannkoogid', en: 'Gluten-free pancakes' },
    desc: {
      ru: 'На рисовой муке, с черникой и кленовым сиропом',
      et: 'Riisijahust, mustikate ja vahtrasiirupiga',
      en: 'Rice-flour pancakes with blueberries and maple syrup',
    },
  },
  {
    id: 'b-smoothiebowl', cat: 'breakfast', photo: '1494597564530-871f2b93ac55', price: 6.8, portion: { v: 320, u: 'g' }, badges: ['vegan', 'gf'],
    name: { ru: 'Смузи-боул', et: 'Smuutikauss', en: 'Smoothie bowl' },
    desc: {
      ru: 'Банан, ягоды, манго, безглютеновая гранола и семена чиа',
      et: 'Banaan, marjad, mango, gluteenivaba granola ja chia-seemned',
      en: 'Banana, berries, mango, gluten-free granola and chia seeds',
    },
  },
  {
    id: 'b-omelette', cat: 'breakfast', photo: '1510693206972-df098062cb71', price: 6.5, portion: { v: 300, u: 'g' }, badges: ['gf'],
    name: { ru: 'Омлет из печи с сыром', et: 'Ahjuomlett juustuga', en: 'Oven-baked omelette with cheese' },
    desc: {
      ru: 'Три яйца, томаты, сыр и зелень — подаём прямо в сковородке',
      et: 'Kolm muna, tomatid, juust ja ürdid – serveerime otse pannil',
      en: 'Three eggs, tomatoes, cheese and herbs — served in the pan',
    },
  },

  // ── Супы ──────────────────────────────────────────────────
  {
    id: 's-borscht', cat: 'soups', photo: '1648726445011-9fbf3a5ddb90', price: 4.9, portion: { v: 350, u: 'ml' }, badges: [],
    name: { ru: 'Борщ с говядиной', et: 'Borš veiselihaga', en: 'Beef borscht' },
    desc: {
      ru: 'Со сметаной, зеленью и ломтиком ржаного хлеба',
      et: 'Hapukoore, ürtide ja viilu rukkileivaga',
      en: 'With sour cream, herbs and a slice of rye bread',
    },
  },
  {
    id: 's-pumpkin', cat: 'soups', photo: '1476718406336-bb5a9690ee2a', price: 4.5, portion: { v: 300, u: 'ml' }, badges: ['vegan', 'gf'],
    name: { ru: 'Тыквенный крем-суп', et: 'Kõrvitsa-kreemsupp', en: 'Pumpkin cream soup' },
    desc: {
      ru: 'С имбирём, кокосовым молоком и тыквенными семечками',
      et: 'Ingveri, kookospiima ja kõrvitsaseemnetega',
      en: 'With ginger, coconut milk and toasted pumpkin seeds',
    },
  },
  {
    id: 's-goulash', cat: 'soups', photo: '1534939561126-855b8675edd7', price: 5.2, portion: { v: 350, u: 'ml' }, badges: ['spicy', 'gf'],
    name: { ru: 'Гуляш-суп', et: 'Gulašisupp', en: 'Goulash soup' },
    desc: {
      ru: 'Говядина, паприка, картофель и немного чили',
      et: 'Veiseliha, paprika, kartul ja veidi tšillit',
      en: 'Beef, paprika, potatoes and a kick of chilli',
    },
  },
  {
    id: 's-lentil', cat: 'soups', photo: '1613844237701-8f3664fc2eff', price: 4.4, portion: { v: 300, u: 'ml' }, badges: ['vegan', 'gf', 'spicy'],
    name: { ru: 'Чечевичный суп с карри', et: 'Läätsesupp karriga', en: 'Red lentil curry soup' },
    desc: {
      ru: 'Красная чечевица, томаты, карри, кинза и зелёный лук',
      et: 'Punased läätsed, tomatid, karri, koriander ja roheline sibul',
      en: 'Red lentils, tomatoes, curry spices, coriander and spring onion',
    },
  },
  {
    id: 's-chicken', cat: 'soups', photo: '1744094127448-90d2a828ed08', price: 4.6, portion: { v: 350, u: 'ml' }, badges: [],
    name: { ru: 'Куриный суп с домашней лапшой', et: 'Kanasupp koduste nuudlitega', en: 'Chicken soup with home-made noodles' },
    desc: {
      ru: 'Наваристый бульон, морковь, сельдерей и укроп',
      et: 'Rammus puljong, porgand, seller ja till',
      en: 'Rich broth, carrots, celery and dill',
    },
  },
  {
    id: 's-pea', cat: 'soups', photo: '1594756202469-9ff9799b2e4e', price: 4.3, portion: { v: 300, u: 'ml' }, badges: ['vegan', 'gf'],
    name: { ru: 'Крем-суп из зелёного горошка', et: 'Rohelise herne kreemsupp', en: 'Green pea cream soup' },
    desc: {
      ru: 'С мятой, кинзой и оливковым маслом',
      et: 'Piparmündi, koriandri ja oliiviõliga',
      en: 'With mint, coriander and olive oil',
    },
  },
  {
    id: 's-minestrone', cat: 'soups', photo: '1603105037880-880cd4edfb0d', price: 4.4, portion: { v: 350, u: 'ml' }, badges: ['vegan'],
    name: { ru: 'Минестроне', et: 'Minestrone', en: 'Minestrone' },
    desc: {
      ru: 'Овощной суп с фасолью, пастой и веганским песто',
      et: 'Köögiviljasupp ubade, pasta ja vegan-pestoga',
      en: 'Vegetable soup with beans, pasta and vegan pesto',
    },
  },

  // ── Горячее ───────────────────────────────────────────────
  {
    id: 'm-schnitzel', cat: 'mains', photo: '1599921841143-819065a55cc6', price: 9.8, portion: { v: 380, u: 'g' }, badges: [],
    name: { ru: 'Шницель из свинины', et: 'Sealiha šnitsel', en: 'Pork schnitzel' },
    desc: {
      ru: 'С жареным картофелем и брусничным соусом',
      et: 'Praekartulite ja pohlakastmega',
      en: 'With pan-fried potatoes and lingonberry sauce',
    },
  },
  {
    id: 'm-salmon', cat: 'mains', photo: '1574484284002-952d92456975', price: 11.9, portion: { v: 320, u: 'g' }, badges: ['gf'],
    name: { ru: 'Лосось в сливочном соусе', et: 'Lõhe koorekastmes', en: 'Salmon in cream sauce' },
    desc: {
      ru: 'С томатами, лимоном, зеленью и рисом',
      et: 'Tomatite, sidruni, ürtide ja riisiga',
      en: 'With tomatoes, lemon, herbs and rice',
    },
  },
  {
    id: 'm-meatballs', cat: 'mains', photo: '1529042410759-befb1204b468', price: 8.4, portion: { v: 350, u: 'g' }, badges: [],
    name: { ru: 'Домашние тефтели', et: 'Kodused lihapallid', en: 'Home-made meatballs' },
    desc: {
      ru: 'Говядина и свинина, руккола, томатный соус и картофельное пюре',
      et: 'Veise- ja sealiha, rukola, tomatikaste ja kartulipüree',
      en: 'Beef and pork, rocket, tomato sauce and mashed potatoes',
    },
  },
  {
    id: 'm-curry', cat: 'mains', photo: '1585937421612-70a008356fbe', price: 8.2, portion: { v: 380, u: 'g' }, badges: ['vegan', 'gf', 'spicy'],
    name: { ru: 'Овощное карри с рисом', et: 'Köögiviljakarri riisiga', en: 'Vegetable curry with rice' },
    desc: {
      ru: 'Нут, батат, шпинат, кокосовое молоко и чили',
      et: 'Kikerherned, bataat, spinat, kookospiim ja tšilli',
      en: 'Chickpeas, sweet potato, spinach, coconut milk and chilli',
    },
  },
  {
    id: 'm-pasta', cat: 'mains', photo: '1551183053-bf91a1d81141', price: 8.9, portion: { v: 320, u: 'g' }, badges: [],
    name: { ru: 'Тальятелле с говядиной и грибами', et: 'Tagliatelle veiseliha ja seentega', en: 'Tagliatelle with beef and mushrooms' },
    desc: {
      ru: 'Сливочный соус, шпинат и пармезан',
      et: 'Koorekaste, spinat ja parmesan',
      en: 'Cream sauce, spinach and parmesan',
    },
  },
  {
    id: 'm-chicken', cat: 'mains', photo: '1598515214211-89d3c73ae83b', price: 9.2, portion: { v: 330, u: 'g' }, badges: ['gf'],
    name: { ru: 'Куриное филе на гриле', et: 'Grillitud kanafilee', en: 'Grilled chicken breast' },
    desc: {
      ru: 'С овощами и грибным соусом',
      et: 'Köögiviljade ja seenekastmega',
      en: 'With vegetables and mushroom sauce',
    },
  },
  {
    id: 'm-pork', cat: 'mains', photo: '1594041680534-e8c8cdebd659', price: 9.5, portion: { v: 380, u: 'g' }, badges: ['gf'],
    name: { ru: 'Запечённая свинина с картофелем', et: 'Ahjupraad kartulitega', en: 'Roast pork with potatoes' },
    desc: {
      ru: 'Как у бабушки: с розмарином и чесноком',
      et: 'Nagu vanaema juures: rosmariini ja küüslauguga',
      en: 'Grandma-style, with rosemary and garlic',
    },
  },
  {
    id: 'm-bowl', cat: 'mains', photo: '1512621776951-a57141f2eefd', price: 8.5, portion: { v: 350, u: 'g' }, badges: ['vegan', 'gf'],
    name: { ru: 'Боул с нутом и авокадо', et: 'Kikerherne-avokaadokauss', en: 'Chickpea and avocado bowl' },
    desc: {
      ru: 'Батат, свёкла, томаты, капуста и соус тахини',
      et: 'Bataat, peet, tomatid, kapsas ja tahinikaste',
      en: 'Sweet potato, beetroot, tomatoes, cabbage and tahini',
    },
  },
  {
    id: 'm-lasagna', cat: 'mains', photo: '1574894709920-11b28e7367e3', price: 9.4, portion: { v: 350, u: 'g' }, badges: [],
    name: { ru: 'Лазанья болоньезе', et: 'Lasanje bolognese', en: 'Lasagne bolognese' },
    desc: {
      ru: 'Говяжий фарш, томаты, бешамель и моцарелла',
      et: 'Veisehakkliha, tomatid, bešamell ja mozzarella',
      en: 'Beef ragù, tomatoes, béchamel and mozzarella',
    },
  },

  // ── Выпечка ───────────────────────────────────────────────
  {
    id: 'p-croissant', cat: 'bakery', photo: '1623334044303-241021148842', price: 2.4, portion: { v: 70, u: 'g' }, badges: [],
    name: { ru: 'Круассан на сливочном масле', et: 'Võicroissant', en: 'Butter croissant' },
    desc: {
      ru: 'Хрустящий, 27 слоёв — печём каждое утро',
      et: 'Krõbe, 27 kihti – küpsetame igal hommikul',
      en: 'Flaky, 27 layers — baked every morning',
    },
  },
  {
    id: 'p-cinnamon', cat: 'bakery', photo: '1509365465985-25d11c17e812', price: 2.9, portion: { v: 120, u: 'g' }, badges: [],
    name: { ru: 'Булочка с корицей', et: 'Kaneelirull', en: 'Cinnamon roll' },
    desc: {
      ru: 'Сдобное тесто, корица и тростниковый сахар',
      et: 'Pärmitainas, kaneel ja roosuhkur',
      en: 'Enriched dough, cinnamon and cane sugar',
    },
  },
  {
    id: 'p-cardamom', cat: 'bakery', photo: '1633785587635-a5c1df91fa90', price: 2.8, portion: { v: 100, u: 'g' }, badges: [],
    name: { ru: 'Кардамонная булочка', et: 'Kardemonisai', en: 'Cardamom knot' },
    desc: {
      ru: 'Скандинавский узелок с кардамоном и жемчужным сахаром',
      et: 'Skandinaavia stiilis kardemonisõlm pärlsuhkruga',
      en: 'Scandinavian-style knot with cardamom and pearl sugar',
    },
  },
  {
    id: 'p-kringel', cat: 'bakery', photo: '1658740878829-f61d207901e0', price: 3.2, portion: { v: 150, u: 'g' }, badges: [],
    name: { ru: 'Крингель с изюмом', et: 'Rosinakringel', en: 'Raisin kringel' },
    desc: {
      ru: 'Эстонская сдобная плетёнка — кусочком или целиком',
      et: 'Eesti pärmitaignast punutis – viiluna või tervikuna',
      en: 'Estonian braided sweet bread — by the slice or whole',
    },
  },
  {
    id: 'p-pirozhki', cat: 'bakery', photo: '1702742136812-d6f9de6df0cf', price: 1.9, portion: { v: 90, u: 'g' }, badges: [],
    name: { ru: 'Пирожки из печи', et: 'Ahjupirukad', en: 'Oven-baked pirozhki' },
    desc: {
      ru: 'С капустой, картошкой и грибами или вишней',
      et: 'Kapsa-, kartuli-seene- või kirsitäidisega',
      en: 'Cabbage, potato and mushroom, or cherry',
    },
  },
  {
    id: 'p-applepie', cat: 'bakery', photo: '1621743478914-cc8a86d7e7b5', price: 3.4, portion: { v: 140, u: 'g' }, badges: [],
    name: { ru: 'Яблочный пирог', et: 'Õunakook', en: 'Apple pie' },
    desc: {
      ru: 'Яблоки с корицей под решёткой из песочного теста',
      et: 'Kaneeliõunad murretaignast võre all',
      en: 'Cinnamon apples under a shortcrust lattice',
    },
  },
  {
    id: 'p-blueberry', cat: 'bakery', photo: '1567327613485-fbc7bf196198', price: 3.6, portion: { v: 140, u: 'g' }, badges: [],
    name: { ru: 'Черничный пирог', et: 'Mustikakook', en: 'Blueberry pie' },
    desc: {
      ru: 'Песочное тесто, черника и сметанная заливка',
      et: 'Murretainas, mustikad ja hapukooretäidis',
      en: 'Shortcrust, blueberries and a sour cream filling',
    },
  },
  {
    id: 'p-tiramisu', cat: 'bakery', photo: '1571115177098-24ec42ed204d', price: 4.2, portion: { v: 150, u: 'g' }, badges: [],
    name: { ru: 'Торт тирамису', et: 'Tiramisu-tort', en: 'Tiramisu cake' },
    desc: {
      ru: 'Бисквит, маскарпоне, эспрессо и какао',
      et: 'Biskviit, mascarpone, espresso ja kakao',
      en: 'Sponge, mascarpone, espresso and cocoa',
    },
  },
  {
    id: 'p-cheesecake', cat: 'bakery', photo: '1524351199678-941a58a3df50', price: 4.2, portion: { v: 150, u: 'g' }, badges: [],
    name: { ru: 'Чизкейк Нью-Йорк', et: 'New Yorgi juustukook', en: 'New York cheesecake' },
    desc: {
      ru: 'Классический, с ягодным соусом',
      et: 'Klassikaline, marjakastmega',
      en: 'Classic, with berry coulis',
    },
  },
  {
    id: 'p-brownie', cat: 'bakery', photo: '1606313564200-e75d5e30476c', price: 3.2, portion: { v: 90, u: 'g' }, badges: ['gf'],
    name: { ru: 'Брауни без глютена', et: 'Gluteenivaba brownie', en: 'Gluten-free brownie' },
    desc: {
      ru: 'Тёмный шоколад, грецкий орех и миндальная мука',
      et: 'Tume šokolaad, kreeka pähkel ja mandlijahu',
      en: 'Dark chocolate, walnuts and almond flour',
    },
  },
  {
    id: 'p-rye', cat: 'bakery', photo: '1549931319-a545dcf3bc73', price: 3.8, portion: { v: 600, u: 'g' }, badges: ['vegan'],
    name: { ru: 'Ржаной хлеб на закваске', et: 'Juuretisega rukkileib', en: 'Rye sourdough loaf' },
    desc: {
      ru: 'Тёмный, с тмином — по эстонскому рецепту',
      et: 'Tume, köömnetega – Eesti retsepti järgi',
      en: 'Dark, with caraway — an Estonian recipe',
    },
  },
  {
    id: 'p-sourdough', cat: 'bakery', photo: '1586444248902-2f64eddc13df', price: 4.2, portion: { v: 700, u: 'g' }, badges: ['vegan'],
    name: { ru: 'Пшеничный хлеб на закваске', et: 'Juuretisega nisuleib', en: 'Wheat sourdough loaf' },
    desc: {
      ru: '48 часов ферментации и хрустящая корочка',
      et: '48-tunnine kääritamine ja krõbe koorik',
      en: '48-hour fermentation and a crackling crust',
    },
  },

  // ── Напитки ───────────────────────────────────────────────
  {
    id: 'd-espresso', cat: 'drinks', photo: '1610889556528-9a770e32642f', price: 2.0, portion: { v: 30, u: 'ml' }, badges: ['vegan', 'gf'],
    name: { ru: 'Эспрессо', et: 'Espresso', en: 'Espresso' },
    desc: {
      ru: 'Бленд Бразилия–Эфиопия, местная обжарка',
      et: 'Brasiilia–Etioopia segu, kohalik röst',
      en: 'Brazil–Ethiopia blend, locally roasted',
    },
  },
  {
    id: 'd-cappuccino', cat: 'drinks', photo: '1506372023823-741c83b836fe', price: 3.0, portion: { v: 250, u: 'ml' }, badges: ['gf'],
    name: { ru: 'Капучино', et: 'Cappuccino', en: 'Cappuccino' },
    desc: {
      ru: 'Можно на овсяном или безлактозном молоке',
      et: 'Soovi korral kaera- või laktoosivaba piimaga',
      en: 'Oat or lactose-free milk on request',
    },
  },
  {
    id: 'd-flatwhite', cat: 'drinks', photo: '1485808191679-5f86510681a2', price: 3.3, portion: { v: 180, u: 'ml' }, badges: ['gf'],
    name: { ru: 'Флэт уайт', et: 'Flat white', en: 'Flat white' },
    desc: {
      ru: 'Двойной ристретто и бархатное молоко',
      et: 'Topelt ristretto ja siidine piimavaht',
      en: 'Double ristretto and silky milk',
    },
  },
  {
    id: 'd-oatlatte', cat: 'drinks', photo: '1570968915860-54d5c301fa9f', price: 3.5, portion: { v: 350, u: 'ml' }, badges: ['vegan'],
    name: { ru: 'Латте на овсяном молоке', et: 'Kaerapiimalatte', en: 'Oat milk latte' },
    desc: {
      ru: 'Мягкий вкус с ореховыми нотами',
      et: 'Pehme maitse pähkliste nootidega',
      en: 'Smooth, with nutty notes',
    },
  },
  {
    id: 'd-raf', cat: 'drinks', photo: '1534778101976-62847782c213', price: 3.9, portion: { v: 300, u: 'ml' }, badges: ['gf'],
    name: { ru: 'Раф лавандовый', et: 'Lavendli-raf', en: 'Lavender raf' },
    desc: {
      ru: 'Эспрессо, взбитый со сливками, ванилью и лавандой',
      et: 'Espresso, vahustatud koore, vanilli ja lavendliga',
      en: 'Espresso whipped with cream, vanilla and lavender',
    },
  },
  {
    id: 'd-matcha', cat: 'drinks', photo: '1515823064-d6e0c04616a7', price: 3.9, portion: { v: 300, u: 'ml' }, badges: ['gf'],
    name: { ru: 'Матча латте', et: 'Matcha latte', en: 'Matcha latte' },
    desc: {
      ru: 'Японский чай матча и молоко на выбор',
      et: 'Jaapani matcha-tee ja piim omal valikul',
      en: 'Japanese matcha with your choice of milk',
    },
  },
  {
    id: 'd-filter', cat: 'drinks', photo: '1442512595331-e89e73853f31', price: 3.2, portion: { v: 250, u: 'ml' }, badges: ['vegan', 'gf'],
    name: { ru: 'Фильтр-кофе', et: 'Filterkohv', en: 'Filter coffee' },
    desc: {
      ru: 'Сезонное зерно, V60 или кемекс',
      et: 'Hooajaline uba, V60 või Chemex',
      en: 'Seasonal single origin, V60 or Chemex',
    },
  },
  {
    id: 'd-cocoa', cat: 'drinks', photo: '1542990253-0d0f5be5f0ed', price: 3.8, portion: { v: 250, u: 'ml' }, badges: ['gf'],
    name: { ru: 'Горячий шоколад', et: 'Kuum šokolaad', en: 'Hot chocolate' },
    desc: {
      ru: 'Бельгийский шоколад 54% на цельном молоке',
      et: 'Belgia šokolaad 54% täispiimaga',
      en: '54% Belgian chocolate with whole milk',
    },
  },
  {
    id: 'd-seabuckthorn', cat: 'drinks', photo: '1605724841466-4b59296daf23', price: 3.9, portion: { v: 400, u: 'ml' }, badges: ['gf'],
    name: { ru: 'Облепиховый чай', et: 'Astelpajutee', en: 'Sea buckthorn tea' },
    desc: {
      ru: 'Облепиха, апельсин, мёд и имбирь — согревает',
      et: 'Astelpaju, apelsin, mesi ja ingver – soojendab',
      en: 'Sea buckthorn, orange, honey and ginger — warms you up',
    },
  },
  {
    id: 'd-tea', cat: 'drinks', photo: '1564890369478-c89ca6d9cde9', price: 3.2, portion: { v: 500, u: 'ml' }, badges: ['vegan', 'gf'],
    name: { ru: 'Чай в чайнике', et: 'Tee kannus', en: 'Pot of tea' },
    desc: {
      ru: 'Чёрный, зелёный или травяной сбор',
      et: 'Must, roheline või taimetee',
      en: 'Black, green or herbal blend',
    },
  },
  {
    id: 'd-lemonade', cat: 'drinks', photo: '1621263764928-df1444c5e859', price: 3.4, portion: { v: 400, u: 'ml' }, badges: ['vegan', 'gf'],
    name: { ru: 'Домашний лимонад', et: 'Kodune limonaad', en: 'Home-made lemonade' },
    desc: {
      ru: 'Лимон, мята и тростниковый сахар',
      et: 'Sidrun, piparmünt ja roosuhkur',
      en: 'Lemon, mint and cane sugar',
    },
  },
  {
    id: 'd-mors', cat: 'drinks', photo: '1563227812-0ea4c22e6cc8', price: 2.9, portion: { v: 400, u: 'ml' }, badges: ['vegan', 'gf'],
    name: { ru: 'Клюквенный морс', et: 'Jõhvikamorss', en: 'Cranberry mors' },
    desc: {
      ru: 'Клюква и брусника, без консервантов',
      et: 'Jõhvikad ja pohlad, säilitusaineteta',
      en: 'Cranberry and lingonberry, no preservatives',
    },
  },
];

export const dishById = Object.fromEntries(dishes.map((d) => [d.id, d]));
