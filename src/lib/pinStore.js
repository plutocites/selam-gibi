import { SEED_PINS } from '../data/addis'

// Stand-in for the original Postgres API, which was not part of the repo.
// Swap these three functions for Supabase/Firebase calls later; the rest of the app won't change.

const KEY = 'streetwise-addis-pins-v1'

const read = () => {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) { /* fall through to seed data */ }
  return SEED_PINS
}

const write = (pins) => {
  try { localStorage.setItem(KEY, JSON.stringify(pins)) } catch (e) { /* storage unavailable */ }
}

export const loadPins = () => read()

export const addPin = ({ description, type, latitude, longitude }) => {
  const pin = { id: `pin-${Date.now()}`, description, type, latitude, longitude, createdAt: new Date().toISOString() }
  const next = [pin, ...read()]
  write(next)
  return next
}

export const resetPins = () => {
  write(SEED_PINS)
  return SEED_PINS
}
