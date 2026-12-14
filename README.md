# local-business-sites

Three demo websites for small local businesses, each built around one action: book a room, book a service slot, reserve a table. Mobile-first, multilingual, plain HTML, CSS and JavaScript with a small Node build script and no framework.

These are demonstration projects, not client work. Business names, addresses, phone numbers and e-mail addresses are fictional.

| Folder | Business | Main flow |
|---|---|---|
| [`merekivi-guest-house`](merekivi-guest-house/) | guest house | rooms, prices and direct booking without aggregator commission |
| [`autopunkt-car-service`](autopunkt-car-service/) | car service | price list and booking of a free time slot |
| [`kohvik-lumi-cafe`](kohvik-lumi-cafe/) | café and bakery | menu, opening hours, table reservation, catering request |

## Build

Each site is independent. Node 20+.

```bash
cd merekivi-guest-house
npm run build
```

The build scripts have no dependencies, so there is nothing to install. Each writes a static site to `dist/`, which can be published on any static hosting.

The per-site READMEs are in Russian.

## Why they exist

Small hotels, car services and cafés lose bookings to phone tag and pay commission to aggregators on every reservation. Their customers mostly arrive on a phone and want to see prices and book in under a minute. Each demo shows that flow end to end.
