# ሰላም ጊቢ

A night-safety map for Addis Ababa, adapted from the open-source `streetwise-hackathon` protest-map project.
Users view and report local hazards (broken streetlights, open trenches, Kiremt flooding, isolated stretches)
and active late-night spots, using landmark names people actually navigate by.

## Development Roles
* Rediet Leul: Engineering
* Meron Getachew: UI/UX + Engineering
* Feven Desta: UI/UX + Engineering

## Technologies Used
* JavaScript: the app's logic. It saves pins, stores the landmarks and text, and caches the map for offline use.
* JSX (React): the screen. It builds the map, sidebar, menu and forms.
* CSS: the design. It sets colors, layout and fonts.
* HTML: the starting page that loads the app.
* JSON: the list of libraries the project needs.
* Markdown: this README, which explains the project and how to run it.
* Tools: Vite (build tool), Leaflet + OpenStreetMap (free map, no API key needed), React Router (navigation).

## Problems We're Solving
* Many streets in Addis Ababa are unsafe at night because of broken streetlights, open trenches, seasonal flooding and isolated stretches.
* Women and other pedestrians have no easy way to find safer routes or see recent reports from their neighborhood.

## Advantages
* Community-sourced reports that anyone can add
* Landmark jump (Bole Medhanialem, Megenagna, Mexico, Meskel Square, Piassa, 4 Kilo) for quick navigation
* No API keys or billing needed
* Map tiles are cached for offline-friendly use
* All UI text is in one file, ready for Amharic, Afaan Oromo, Tigrinya and Somali

## Solution
* Users can drop pins to report hazards and active late-night spots.
* Users can browse reports near them on an interactive map of Addis Ababa.
* Pins are currently saved in the browser (localStorage), so the app works without a backend.

## What changed from the original
- Create React App 3 + Google Maps  ->  Vite + React 18 + Leaflet/OSM (no billing key, offline-capable tiles)
- Missing Postgres API  ->  `src/lib/pinStore.js` (localStorage + seed pins). Swap for Supabase/Firebase later.
- Pin types: protest/police/other  ->  no streetlight, open trench, flooding, isolated, active late-night spot
- Map centred on Addis; landmark jump (Bole Medhanialem, Megenagna, Mexico, Meskel Square, Piassa, 4 Kilo)
- All UI text in `src/lib/strings.js`, ready for Amharic, Afaan Oromo, Tigrinya, Somali
- Resources page: Addis emergency numbers + night-walking tips

## Caveats
- Seed pins are illustrative demo data, labelled "Demo data" in the UI. Landmark coordinates are approximate.
- Emergency numbers should be verified before publishing.
- The service worker caches only tiles the user has viewed. OSM's tile servers forbid bulk downloads, so for real
  offline coverage of Addis, ship your own tile extract (e.g. PMTiles).

## Run it
```
npm install
npm run dev      # http://localhost:5173
npm run build
```
No API keys needed: the map uses Leaflet + OpenStreetMap.
