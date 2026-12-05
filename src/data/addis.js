// Addis Ababa reference data.
// NOTE: coordinates are approximate and for demo purposes. Verify before relying on them.

export const ADDIS_CENTER = [9.0192, 38.7525]
export const ADDIS_ZOOM = 13

export const LANDMARKS = [
  { id: 'bole', name: 'Bole Medhanialem', lat: 8.9955, lng: 38.787 },
  { id: 'megenagna', name: 'Megenagna', lat: 9.02, lng: 38.801 },
  { id: 'mexico', name: 'Mexico Square', lat: 9.0102, lng: 38.7438 },
  { id: 'meskel', name: 'Meskel Square', lat: 9.0105, lng: 38.7613 },
  { id: 'piassa', name: 'Piassa', lat: 9.0355, lng: 38.752 },
  { id: '4kilo', name: '4 Kilo', lat: 9.0385, lng: 38.7625 },
]

// type id -> display colour. Labels live in lib/strings.js so they can be translated.
export const PIN_TYPES = {
  no_streetlight: { color: '#F9B42D' },
  open_trench: { color: '#F62459' },
  flooding: { color: '#3498DB' },
  isolated: { color: '#8E44AD' },
  active_spot: { color: '#00B16A' },
}

// Illustrative demo pins placed near landmarks. Not real reports.
export const SEED_PINS = [
  { id: 'seed-1', type: 'no_streetlight', description: 'Streetlight out on the side street behind the main road', latitude: 8.9942, longitude: 38.7885, seed: true },
  { id: 'seed-2', type: 'open_trench', description: 'Open trench from roadwork, narrow gap on the left', latitude: 9.0188, longitude: 38.7992, seed: true },
  { id: 'seed-3', type: 'isolated', description: 'Quiet cobble stretch, few people after 9pm', latitude: 9.0115, longitude: 38.7452, seed: true },
  { id: 'seed-4', type: 'active_spot', description: '24-hour pharmacy and open cafe, well lit', latitude: 8.9962, longitude: 38.7858, seed: true },
  { id: 'seed-5', type: 'flooding', description: 'Water pools here during Kiremt rain', latitude: 9.0098, longitude: 38.7622, seed: true },
  { id: 'seed-6', type: 'active_spot', description: 'Busy minibus terra, people around until late', latitude: 9.0392, longitude: 38.7612, seed: true },
  { id: 'seed-7', type: 'no_streetlight', description: 'Dark stretch between the terra and the housing blocks', latitude: 9.0362, longitude: 38.7535, seed: true },
]
