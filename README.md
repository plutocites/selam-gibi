# ሰላም ጊቢ

A night-safety map for Addis Ababa, adapted from the open-source `streetwise-hackathon` protest-map project.
Users view and report local hazards (broken streetlights, open trenches, Kiremt flooding, isolated stretches)
and active late-night spots, using landmark names people actually navigate by.

## Run it
```
npm install
npm run dev      # http://localhost:5173
npm run build
```
No API keys needed: the map uses Leaflet + OpenStreetMap.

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

## Credits
Original project by Esther Kim, Jahla Pope, Bennett Jobling, Jose Veliz, Briahna Yee and Peter Nguyen.
The upstream repo has no license file; get the authors' permission before publishing this derivative.
