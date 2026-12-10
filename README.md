# Pohodniške poti Slovenije

Spletna aplikacija za odkrivanje, pregledovanje in dodajanje pohodniških poti po Sloveniji. Frontend je izdelan v Reactu (Vite) z React Routerjem. Podatki so zaenkrat testni (mapa `src/data`) in bodo kasneje nadomeščeni s podatki iz baze.

## Ciljni uporabniki

- rekreativni pohodniki, ki iščejo ustrezno pot glede na težavnost in kategorijo,
- družine, ki iščejo lahke izlete,
- izkušeni planinci, ki želijo deliti svoje poti.

## Načrtovane funkcionalnosti

- pregled poti z iskanjem po nazivu ter filtriranjem po kategoriji in težavnosti,
- podrobnosti posamezne poti (dolžina, vzpon, regija, opis),
- dodajanje in urejanje poti,
- registracija in prijava uporabnikov,
- povezava z bazo in zaledjem (naslednja faza).

## Strani

| Pot | Opis |
| --- | --- |
| `/` | Domača stran |
| `/poti` | Seznam poti z iskanjem in filtriranjem |
| `/poti/:id` | Podrobnosti poti (dinamična pot) |
| `/poti/nova` | Obrazec za dodajanje poti |
| `/poti/:id/uredi` | Obrazec za urejanje poti |
| `/prijava` | Prijava |
| `/registracija` | Registracija |
| `*` | Stran 404 |

## Struktura

```
src/
  assets/      ilustracije
  components/  ponovno uporabne komponente
  data/        testni podatki
  layouts/     postavitev Layout (glava, noga, Outlet)
  pages/       strani
```

## Namestitev in zagon

```bash
npm install
npm run dev
```

Aplikacija je nato dostopna na naslovu, ki ga izpiše Vite (običajno http://localhost:5173).

Drugi ukazi: `npm run lint` (preverjanje kode), `npm run build` (produkcijska različica).
