// English
import { strip } from '../lib.mjs';
import alt from './alt-en.mjs';

export default {
  nav: {
    home: 'Home', rooms: 'Rooms', offers: 'Special offers', about: 'About', contacts: 'Contact',
    book: 'Book now', menu: 'Menu', main: 'Main menu', langLabel: 'Site language',
    skip: 'Skip to content', homeLabel: 'Merekivi — home', crumbs: 'Breadcrumb'
  },
  common: {
    from: 'from', perNight: '/ night', m2: 'm²', upTo: 'up to', guestsShort: 'guests',
    guestForms: { one: 'guest', other: 'guests' },
    breakfastIncluded: 'breakfast included', book: 'Book now', details: 'Details', photos: 'photos', yes: 'yes'
  },
  footer: {
    tagline: 'A family-run guest house in the pine forest on the Baltic coast.',
    navTitle: 'Explore', faq: 'FAQ', contactsTitle: 'Contact', country: 'Estonia',
    hours: 'Daily 8 am – 10 pm', directTitle: 'Book direct',
    directText: 'The best rate and little extras — only on our website.', directCta: 'Check availability',
    demo: 'Demo website. The name and contact details are fictional.', photos: 'Photos:'
  },
  lightbox: { label: 'Photo viewer', close: 'Close', prev: 'Previous photo', next: 'Next photo' },
  carousel: { prev: 'Previous review', next: 'Next review' },
  quick: {
    checkin: 'Check-in', checkout: 'Check-out', guests: 'Guests', choose: 'Add date',
    submit: 'Check availability', hintCheckin: 'Choose your check-in date'
  },
  direct: {
    eyebrow: 'Direct booking',
    title: 'Book direct — <em>cheaper</em> than on booking sites',
    lead: 'Booking platforms charge hotels up to 18% commission, and it ends up in your price. Book with us and you don’t pay a middleman — you get more.',
    perks: [
      { icon: 'shield', title: 'Best rate', text: 'Found it cheaper? We refund the difference.' },
      { icon: 'refresh', title: 'Free cancellation', text: 'Up to 48 hours before arrival.' },
      { icon: 'sauna', title: 'Sauna on us', text: '2 hours of sauna for stays of 3+ nights.' },
      { icon: 'key', title: 'Early check-in', text: 'Free whenever the room is ready.' }
    ],
    receiptLabel: 'Example savings calculation', receiptNo: 'Receipt No. 0042',
    example: '{room}, {n} nights, 2 guests', ota: 'Via a booking site', site: 'On our website',
    gift: 'Sauna, 2 hours', giftNote: 'free for 3+ nights', save: 'You save',
    note: 'Example based on an off-season weekday rate.', cta: 'Book direct'
  },
  meta: {
    hotelName: 'Merekivi Guest House',
    ogAlt: 'Merekivi guest house by the sea in Narva-Jõesuu, Estonia',
    amenityFeatures: ['Free Wi-Fi', 'Free parking', 'Breakfast included', 'Sauna', 'Pets allowed', 'EV charging', 'Beach 300 m away'],
    home: { title: 'Merekivi — seaside guest house in Narva-Jõesuu, Estonia', description: '8 cosy rooms 300 m from the beach: pine forest, wood-fired sauna, breakfast included, pets welcome. Book direct — cheaper than on booking sites.' },
    rooms: { title: 'Rooms & rates — Merekivi Guest House, Narva-Jõesuu', description: '4 room types, from the cosy Pine Room to a suite with its own sauna. From €69 a night with breakfast, free parking.' },
    booking: { title: 'Book direct, no commission — Merekivi', description: 'Book your room directly: choose dates, room and extras. No prepayment, free cancellation up to 48 hours before arrival.' },
    offers: { title: 'Special offers & packages — Merekivi, Narva-Jõesuu', description: 'A romantic weekend in the sauna suite, a family break with a free night and 15% off when you book early.' },
    about: { title: 'About & contact — Merekivi Guest House', description: 'The story of our 1934 villa, the team, how to get to Narva-Jõesuu and answers to common questions: check-in, pets, parking, cancellation.' },
    notfound: { title: 'Page not found — Merekivi', description: 'This page doesn’t exist. Go back home or browse our rooms.' },
    room: (room, ctx) => {
      const r = ctx.t.data.rooms[room.id];
      return {
        title: `${strip(r.name)} — ${room.size} m², up to ${room.guests} guests | Merekivi`,
        description: `${strip(r.short)} From €${room.rate.weekday} a night, breakfast included. Book direct.`
      };
    }
  },
  home: {
    hero: {
      eyebrow: 'Narva-Jõesuu · Estonia',
      title: 'A house by the sea, <em>where the pines whisper</em>',
      lead: 'Eight light-filled rooms 300 metres from the beach. A wood-fired sauna, breakfast and the quiet of the pine forest.',
      captions: ['Golden hour on the shore', 'Dunes and pale sand', 'Wood-fired sauna', 'Light-filled rooms'],
      pause: 'Pause slideshow', play: 'Play slideshow'
    },
    intro: {
      eyebrow: 'Merekivi',
      statement: 'We restored a 1934 villa so that <em>time could slow down</em> here: eight rooms, a wood-fired sauna, breakfasts made from local produce and the sea at the end of a pine-forest path.',
      facts: [
        { value: '300 m', label: 'to the beach through the forest', count: 300 },
        { value: '8', label: 'rooms for 2–4 guests', count: 8 },
        { value: '7.5 km', label: 'of sandy beach', count: 7.5, decimals: 1 },
        { value: '1934', label: 'the year the villa was built' }
      ]
    },
    marquee: ['Sea', 'Meri', 'Море', 'Pines', 'Männid', 'Сосны', 'Sauna', 'Saun', 'Сауна', 'Silence', 'Vaikus', 'Тишина'],
    why: {
      eyebrow: 'Why Merekivi',
      title: 'Everything you need <em>to breathe out</em>',
      lead: 'A small house in a seaside pine forest. No lobby, no bustle — just care for the details that turn a trip into a real rest.'
    },
    rooms: {
      eyebrow: 'Rooms',
      title: 'Four room types, <em>eight stories</em>',
      lead: 'Pale wood, linen and wool, windows onto the pines or the sea. Breakfast is included with every room.',
      all: 'All rooms'
    },
    reviews: { eyebrow: 'Reviews', title: 'Guests <em>come back</em>', ratingText: 'average rating from {n} guest reviews', label: 'Guest reviews' },
    nearby: {
      eyebrow: 'Nearby',
      title: 'Everything close — <em>nothing superfluous</em>',
      lead: 'The beach, the forest and the resort promenade are all a short walk away. Narva Castle is a twenty-minute drive.'
    },
    insta: { eyebrow: 'Instagram', lead: 'Tag us in your photos — our favourite guest shots end up here.', follow: 'Follow' },
    cta: { eyebrow: 'The sea is waiting', title: 'Are your dates <em>still free?</em>', button: 'Check availability' }
  },
  rooms: {
    eyebrow: 'Rooms & rates',
    title: 'Rooms you’ll <em>want to stay in</em>',
    lead: '8 rooms in four types — for couples, families or a slow weekend with your own sauna.',
    intro: 'Every room includes breakfast, Wi-Fi and parking. Each one has natural wood, linen bedding, wool throws and a silence you can actually hear.',
    filterLabel: 'Filter rooms',
    filters: { all: 'All', couple: 'For two', family: 'For families', sea: 'Sea view', sauna: 'With sauna' },
    filterStatus: 'Rooms shown: {n}',
    openGallery: 'Open gallery: {room}',
    compare: {
      eyebrow: 'Compare', title: 'Rooms <em>side by side</em>', param: 'Feature', size: 'Size', guests: 'Guests',
      bed: 'Bed', view: 'View', sauna: 'Private sauna', balcony: 'Balcony or terrace', kitchen: 'Kitchenette',
      bath: 'Bathtub', pets: 'Pets allowed', units: 'Rooms of this type', price: 'Price per night, from'
    }
  },
  room: {
    size: 'Size', bed: 'Bed', guests: 'Guests', view: 'View',
    about: 'About the room', amenities: 'Amenities', always: ['breakfast', 'parking'],
    availability: 'Availability',
    availabilityNote: 'Each date shows the nightly rate. Pick your check-in and check-out dates and we’ll total it up instantly.',
    legend: { free: 'Available', busy: 'Booked', selected: 'Your dates' },
    noscript: 'Enable JavaScript to see the calendar, or give us a call.',
    rules: 'House rules',
    rulesList: [
      { icon: 'clock', title: 'Check-in from {in}, check-out by {out}', text: 'Early check-in is free if the room is ready.' },
      { icon: 'paw', title: 'Pets', text: '€15 per night, up to two pets. Not in the suite.' },
      { icon: 'refresh', title: 'Free cancellation', text: 'Up to 48 hours before arrival.' },
      { icon: 'leaf', title: 'Quiet hours after 11 pm', text: 'Smoking outdoors only.' }
    ],
    weekendFrom: 'Fri–Sat from {p}',
    pickDates: 'Pick dates in the calendar to see the exact price.',
    notes: ['No prepayment', 'Free cancellation up to 48 h', 'Best rate on our website'],
    othersEyebrow: 'More rooms', others: 'Explore <em>other rooms</em>', allPhotos: 'All photos'
  },
  booking: {
    title: 'Booking',
    heading: 'Book <em>commission-free</em>',
    trust: [
      { icon: 'shield', text: 'Best rate guaranteed' },
      { icon: 'refresh', text: 'Free cancellation up to 48 h' },
      { icon: 'key', text: 'No prepayment' }
    ],
    steps: ['Dates', 'Room', 'Extras', 'Guest', 'Review'],
    decrease: 'Decrease', increase: 'Increase', included: 'Included', inPackage: 'Included in package',
    optional: 'optional', removeOffer: 'Remove',
    s1: { title: 'When are you arriving?', lead: 'Choose your check-in date, then your check-out date.', adults: 'Adults', adultsHint: '13 years and over', children: 'Children', childrenHint: 'up to 12 years' },
    s2: { title: 'Choose your room', lead: 'Prices are for the whole stay, breakfast included.' },
    s3: { title: 'Extras', lead: 'Make it special — you can change everything after booking, too.' },
    s4: {
      title: 'Guest details', lead: 'We’ll send the booking confirmation to this email.',
      firstName: 'First name', lastName: 'Last name', email: 'Email', emailHint: 'For example anna@mail.ee',
      phone: 'Phone', phoneHint: 'Including country code, e.g. +372 5123 4567',
      country: 'Country', arrival: 'Arrival time', comment: 'Special requests'
    },
    countries: ['Estonia', 'Finland', 'Latvia', 'Lithuania', 'Germany', 'Sweden', 'Poland', 'Other country'],
    arrivalLate: 'After 11 pm',
    s5: {
      title: 'Review your booking', lead: 'All correct? You pay on arrival — no prepayment.',
      agree: 'I agree to the house rules and the processing of my personal data',
      demoNote: 'This is a demo website: the booking is not sent anywhere and no data is stored.'
    },
    back: 'Back', next: 'Continue', submit: 'Send booking',
    summary: { title: 'Your booking', room: 'Room', dates: 'Dates', guests: 'Guests', total: 'Total', notes: ['Pay on arrival', 'Free cancellation up to 48 h'], details: 'Details' },
    thanks: {
      eyebrow: 'Booking sent', title: 'Thank you!',
      lead: 'We’ve received your booking and will confirm it by email within the hour.',
      number: 'Booking number',
      next: ['Check your inbox — the confirmation arrives within the hour.', 'The day before arrival we’ll send the door code and directions.', 'On arrival day we’ll heat the sauna if you ordered it.'],
      ics: 'Add to calendar', home: 'Back to home', demo: 'Demo mode: the booking was not sent to a server.'
    }
  },
  offers: {
    eyebrow: 'Special offers',
    title: 'Reasons to come <em>to the sea</em>',
    lead: 'Packages with gifts and discounts — only when you book on our website.',
    save: 'you save {sum}', cta: 'Book this package',
    gift: {
      eyebrow: 'Gift voucher', title: 'Give <em>a weekend by the sea</em>',
      text: 'A voucher for any amount or a specific package — in a kraft-paper envelope or by email. Valid for 12 months.',
      cta: 'Order a voucher', card: 'Gift voucher', subject: 'Merekivi gift voucher'
    }
  },
  about: {
    eyebrow: 'About us',
    title: 'A house with a story <em>since 1934</em>',
    lead: 'A family-run guest house in an old summer villa. Eight rooms, pines all around and the sea five minutes away.',
    story: {
      eyebrow: 'Our story', title: 'A house that has <em>seen a century</em>',
      text: [
        'Merekivi means “sea stone” in Estonian. Anna found a smooth one on the beach the day we first saw this house. It still sits on the reception desk by the door.',
        'We didn’t want to build “just another hotel”. We wanted to keep the soul of an old summer house — creaking floorboards, the smell of pine resin, a veranda where tea lasts until sunset — and add everything you need for a proper rest.'
      ],
      caption: 'Wooden summer houses — the soul of the resort since the 19th century'
    },
    team: { eyebrow: 'The team', title: 'There are <em>three of us</em> — always close by', lead: 'A small house means people know your name. We live here all year round and we’re always within reach.' },
    contacts: {
      eyebrow: 'Contact', title: 'How to <em>find us</em>',
      address: 'Address', phone: 'Phone', email: 'Email', emailHint: 'We reply within an hour',
      checkin: 'Check-in and check-out', checkinText: 'Check-in from {in}, check-out by {out}. Late arrival — with a door code.',
      howTo: 'Getting here',
      routes: [
        { icon: 'car', title: 'By car', text: '210 km from Tallinn, about 2.5 hours on the E20. Free parking in the courtyard.' },
        { icon: 'bus', title: 'By bus', text: 'Direct buses from Tallinn and Narva. The stop is a 7-minute walk away.' },
        { icon: 'walk', title: 'From Narva', text: '14 km: 15–20 minutes by taxi or bus. Transfers on request.' }
      ],
      openMap: 'Open in Google Maps'
    },
    map: {
      title: 'Map of the area around Merekivi',
      desc: 'The guest house in the pine forest, the beach 300 metres away, the promenade, spas and the mouth of the Narva river. Narva Castle is 14 km to the south.',
      sea: 'Narva Bay', river: 'Narva River', beach: 'Beach · 7.5 km', forest: 'Pine forest', narva: 'Narva 14 km'
    },
    faq: { eyebrow: 'Questions', title: 'Frequently asked <em>questions</em>', lead: 'Didn’t find your answer? Call or write to us — we reply within an hour.' }
  },
  notfound: {
    title: 'This path was <em>washed away</em>',
    text: 'We couldn’t find that page — maybe it has moved. But the sea and the pines are right where they were.',
    home: 'Back to home', rooms: 'See the rooms'
  },
  data: {
    rooms: {
      pine: {
        name: 'Pine Room', kicker: 'Standard · forest view',
        short: 'A cosy room for two with a window onto the pine forest. Linen bedding, oak floors and a silence you can hear.',
        desc: [
          'The most intimate room in the house: 18 m² of pale wood and soft textiles. A 160 cm queen-size bed, wool throws and a window the pines peek into.',
          'It’s a room for falling asleep to the sound of the forest and waking up for breakfast. The Pine Rooms are on the ground floor with garden access, which makes them perfect if you travel with a dog.'
        ],
        bed: 'Queen, 160 cm', bedShort: '160 cm bed', view: 'Pine forest'
      },
      wave: {
        name: 'Wave Room', kicker: 'Superior · balcony',
        short: 'A spacious room with a balcony and a glimpse of the sea through the pines. Reading chair, bathtub and robes.',
        desc: [
          '24 m² on the first floor: a 180 cm king-size bed, an armchair by the window and a private balcony with a view of the sea between the pine trunks. The bathroom has a tub, robes and natural toiletries.',
          'We can add an extra bed for a child on request. In summer the balcony is the best spot for morning coffee.'
        ],
        bed: 'King, 180 cm', bedShort: '180 cm bed', view: 'Sea through the pines'
      },
      dune: {
        name: 'Dune Family Room', kicker: 'Family · up to 4 guests',
        short: 'Two zones, a kitchenette and a kids’ corner. A room with space for everyone — grown-ups, children and the dog.',
        desc: [
          '34 m²: a bedroom with a 160 cm bed and a living area with a sofa bed for two. The kitchenette has a hob, fridge and tableware — for a child’s breakfast at any hour.',
          'Cot, high chair, books and board games are free. You can borrow bikes for the whole family from us.'
        ],
        bed: '160 cm + sofa bed', bedShort: '160 cm + sofa bed', view: 'Garden and pines'
      },
      suite: {
        name: 'Merekivi Suite', kicker: 'Suite · private sauna',
        short: 'Our finest room: a private sauna, a freestanding bathtub, a fireplace and a terrace with a sea view.',
        desc: [
          '42 m² under the roof with high ceilings and exposed beams. A 180 cm king-size bed, a fireplace, a bathtub by the window and your own Finnish sauna.',
          'You can see the sea from the terrace. Sauna in the evening, breakfast in your room in the morning. There is only one suite, so it books up early.'
        ],
        bed: 'King, 180 cm', bedShort: '180 cm bed', view: 'Sea and pines'
      }
    },
    amenities: {
      wifi: 'Wi-Fi 300 Mbps', pine: 'Forest view', shower: 'Shower', coffee: 'Coffee machine & tea', tv: 'Smart TV',
      desk: 'Work desk', paw: 'Pets allowed', door: 'Balcony or terrace', wave: 'Sea view', bath: 'Bathtub',
      robe: 'Robes & slippers', kitchen: 'Kitchenette', kids: 'Kid-friendly', bike: 'Bicycles', sauna: 'Private sauna',
      flame: 'Fireplace', breakfast: 'Breakfast included', parking: 'Free parking'
    },
    extras: {
      breakfast: { name: 'Breakfast buffet', desc: 'Every morning 8–10:30 am on the veranda: porridge, local curd cheese, pastries, coffee.', unit: '' },
      roomBreakfast: { name: 'Breakfast in your room', desc: 'We’ll bring a breakfast basket at the time you choose.', unit: '/ morning' },
      sauna: { name: 'Wood-fired sauna, 2 hours', desc: 'The courtyard sauna just for your group: towels, whisks and herbal tea.', unit: '/ session' },
      lateCheckout: { name: 'Late check-out until 3 pm', desc: 'No rush: one more walk to the sea before you hit the road.', unit: 'one-off' },
      pet: { name: 'Pet', desc: 'Bed, bowls and a paw towel. Up to two pets, not in the suite.', unit: '/ night' },
      flowers: { name: 'Flowers & sparkling wine', desc: 'A bouquet from a local florist and a bottle of sparkling wine on arrival.', unit: 'one-off' },
      bikes: { name: 'Bicycles', desc: 'City bikes with helmets; kids’ bikes available.', unit: '/ day each' }
    },
    offers: {
      romantic: {
        name: 'Romantic weekend', kicker: 'For two',
        text: 'Two days just for you: the suite with its own sauna and fireplace, flowers and sparkling wine on arrival, breakfast in bed and no rush on Sunday.',
        includes: ['2 nights in the Merekivi Suite with sauna', 'A bouquet and a bottle of sparkling wine', 'Breakfast in your room both mornings', 'Late check-out until 3 pm', '10% off the room rate'],
        terms: '2 nights or more, Friday and Saturday. Valid all year except public holidays.',
        badge: '−10%', badgeText: 'plus gifts', per: 'for 2 nights for two'
      },
      family: {
        name: 'Family break', kicker: 'For families',
        text: 'A carefree holiday by the sea: a spacious room with a kitchenette, bikes for the whole family and the fourth night on us.',
        includes: ['Dune Family Room for up to 4 guests', 'Every 4th night free', 'Bikes for the whole family', 'Cot and high chair', 'Children under 6 stay free'],
        terms: '3 nights or more. Free night when you book 4 nights or more.',
        badge: '4 = 3', badgeText: 'free night', per: 'for 4 nights'
      },
      early: {
        name: 'Early booking', kicker: 'For planners',
        text: 'Book 60 days or more in advance and get 15% off any room. The best way to secure your summer dates.',
        includes: ['15% off the rate in any room', 'Valid for all dates, including summer', 'Free cancellation up to 14 days ahead', 'Add any extras you like'],
        terms: 'Check-in at least 60 days after the booking date. Cannot be combined with other packages.',
        badge: '−15%', badgeText: '60 days ahead', per: '/ night'
      }
    },
    reviews: [
      { name: 'Marina K.', from: 'Tallinn', room: 'Wave Room', date: 'October 2026', text: 'We woke up to the sound of the sea and the pines and slept properly for the first time in a year. Sauna in the evening, warm cardamom buns in the morning. We’ll be back in summer!' },
      { name: 'Jaan T.', from: 'Tartu', room: 'Pine Room', date: 'September 2026', text: 'Very cosy and spotlessly clean. The beach is a couple of minutes along a forest path. And breakfast deserves a special mention: local curd cheese, rye bread and real coffee.' },
      { name: 'Laura & Mikko', from: 'Helsinki', room: 'Suite', date: 'August 2026', text: 'Having our own sauna in the suite was the highlight of the trip. Quiet, stylish, and the hosts gave us the best tips for the coast. Booking direct was cheaper, too.' },
      { name: 'Olga & Sergei', from: 'Riga', room: 'Dune Room', date: 'July 2026', text: 'Freedom for the kids: the sea next door, bikes, everything for a toddler in the room. And our corgi was welcomed like family — he was the happiest of us all.' },
      { name: 'Andres P.', from: 'Pärnu', room: 'Pine Room', date: 'March 2026', text: 'We came with our dog and felt truly expected: a bed, bowls and treats were already in the room. The sea in March and an empty beach are a joy of their own.' },
      { name: 'Katrin M.', from: 'Berlin', room: 'Wave Room', date: 'June 2026', text: 'The best breakfast of our whole Baltic trip, a balcony with a sea view and wonderfully warm hosts. We’ll definitely come again.' }
    ],
    nearby: [
      { name: 'The beach', text: '7.5 km of pale sand along Narva Bay — one of the longest beaches in Estonia.', dist: '300 m', time: '4 min walk', mode: 'walk', image: 'near_beach' },
      { name: 'Pine forest trails', text: 'The forest starts at the gate: morning runs, blueberries in July, mushrooms in September.', dist: '50 m', time: '1 min walk', mode: 'walk', image: 'near_trail' },
      { name: 'The promenade', text: 'A seafront promenade with cafés, playgrounds and the best sunsets over the bay.', dist: '450 m', time: '6 min walk', mode: 'walk', image: 'near_promenade' },
      { name: 'Spa centres', text: 'The resort’s pools, saunas and treatments — for a rainy day.', dist: '1.2 km', time: '15 min walk', mode: 'walk', image: 'near_spa' },
      { name: 'River mouth & lighthouse', text: 'Where the Narva river meets the sea: fishermen, gulls and quiet sunrises.', dist: '2.4 km', time: '10 min by bike', mode: 'bike', image: 'near_lighthouse' },
      { name: 'Narva Castle', text: 'The medieval Hermann Castle on the banks of the Narva and a stroll along the river promenade.', dist: '14 km', time: '20 min drive', mode: 'car', image: 'near_castle' }
    ],
    why: [
      { icon: 'wave', title: 'Beach 300 metres away', text: 'A path through the pines leads straight to the sea. Beach towels and blankets are on us.' },
      { icon: 'pine', title: 'Pine forest all around', text: 'The air smells of pine needles and sea, and silence is the main service of the house.' },
      { icon: 'sauna', title: 'Wood-fired sauna', text: 'A real Finnish sauna in the courtyard — with whisks, herbal tea and a cold plunge tub.' },
      { icon: 'breakfast', title: 'Breakfast included', text: 'Porridge, local curd cheese, rye bread, pastries from our own oven and good coffee.' },
      { icon: 'paw', title: 'Pets welcome', text: 'Dogs and cats are welcome guests: a bed, bowls and treats wait in the room.' },
      { icon: 'parking', title: 'Free parking', text: 'A space in the courtyard for every guest, plus an EV charger.' }
    ],
    faq: [
      { q: 'What are the check-in and check-out times?', a: 'Check-in from 3 pm, check-out by 12 noon. If the room is free, early check-in is free of charge. Late check-out until 3 pm costs €25.' },
      { q: 'Can I bring my pet?', a: 'Yes, dogs and cats are welcome in all rooms except the suite. Up to two pets, €15 per night. We provide a bed, bowls and a paw towel.' },
      { q: 'Is there parking?', a: 'Yes, free parking in the courtyard — no need to reserve a space. There is also an EV charging point (Type 2).' },
      { q: 'What is the cancellation policy?', a: 'Free cancellation up to 48 hours before arrival. For later cancellations we charge the first night. Early-booking reservations can be cancelled free of charge up to 14 days ahead.' },
      { q: 'Is breakfast included?', a: 'Yes, the breakfast buffet from 8 to 10:30 am is included in every rate. Breakfast in your room is €9 per morning.' },
      { q: 'How do I pay?', a: 'Booking on our website requires no prepayment: you pay on arrival by card or in cash. Company invoices on request.' },
      { q: 'Are children welcome?', a: 'Of course. Children under 6 without a separate bed stay free. A cot and high chair are available free of charge on request.' },
      { q: 'How do I get to you?', a: 'By car it’s about 2.5 hours from Tallinn (210 km). By bus — directly to Narva-Jõesuu or via Narva, then a 15-minute taxi ride. We can arrange a transfer on request.' }
    ],
    team: [
      { name: 'Anna Kukk', role: 'Your host', text: 'She’ll welcome you, pour you some tea and tell you where tonight’s best sunset will be.' },
      { name: 'Martin Kukk', role: 'Sauna master & restorer', text: 'He restored the 1934 veranda with his own hands and heats the sauna the old way.' },
      { name: 'Tiiu Saar', role: 'Breakfasts & baking', text: 'Her cardamom buns are the reason guests wake up on time.' }
    ],
    timeline: [
      { year: '1934', text: 'A Narva merchant builds a summer villa in the pine forest of the Hungerburg resort — as Narva-Jõesuu was then called.' },
      { year: '1960s', text: 'The villa becomes a holiday home where families of Kreenholm textile workers spend their summers.' },
      { year: '2019', text: 'Anna and Martin buy the empty house and spend two years restoring it, keeping the pine floors, the veranda and the carved window frames.' },
      { year: '2021', text: 'Merekivi welcomes its first guests: 8 rooms, a sauna in the courtyard and breakfasts on the veranda.' },
      { year: '2025', text: 'A suite with its own sauna and an EV charging station are added.' }
    ],
    insta: alt.insta,
    alt: alt.alt
  },
  js: {
    checkin: 'Check-in', checkout: 'Check-out', choose: 'Add date',
    nights: { one: 'night', other: 'nights' },
    guests: { one: 'guest', other: 'guests' },
    adults: { one: 'adult', other: 'adults' },
    children: { one: 'child', other: 'children' },
    prevMonth: 'Previous month', nextMonth: 'Next month',
    busy: 'booked', free: 'available', selected: 'selected', past: 'unavailable',
    pickCheckin: 'Choose your check-in date', pickCheckout: 'Now choose your check-out date',
    rangeBusy: 'Some nights in this range are booked — please choose other dates.',
    weekday: 'weekday', weekend: 'Fri–Sat', season: 'high season',
    ota: 'On booking sites', save: 'You save {sum}', discount: 'Discount', freeNight: 'Free night',
    total: 'Total', nightsFor: 'for {n} {nights}', perNight: 'per night',
    available: 'Available for your dates', unavailable: 'Booked for these dates', capacity: 'Sleeps up to {n}',
    pickDatesFirst: 'Choose your dates first',
    err: {
      dates: 'Please choose check-in and check-out dates.', room: 'Please choose a room.',
      roomBusy: 'This room is booked for the selected dates — choose another room or change the dates.',
      capacity: 'This room can’t sleep that many guests.',
      firstName: 'Please enter your first name.', lastName: 'Please enter your last name.',
      email: 'Please enter a valid email, e.g. anna@mail.ee.',
      phone: 'Please enter a phone number with country code, e.g. +372 5123 4567.',
      agree: 'Please accept the house rules.', fix: 'Please check the highlighted fields.'
    },
    review: { dates: 'Dates', room: 'Room', guests: 'Guests', extras: 'Extras', guest: 'Guest', edit: 'Edit', none: 'No extras', total: 'Total, payable on arrival' },
    thanksName: 'Thank you, {name}!',
    offer: {
      applied: '{name} package', early: '15% early-booking discount applied.',
      earlyNo: 'The discount applies to check-ins from {date} — choose later dates.',
      familyMore: 'Add {n} more and one night is on us.', familyOk: 'Free night applied.',
      romantic: 'The package gifts have been added to your booking.', minNights: 'This package requires at least {n} nights.'
    },
    lightboxCount: '{i} of {n}',
    icsTitle: 'Merekivi — your stay', icsDesc: 'Booking {no}. Check-in from {in}, check-out by {out}.'
  }
};
