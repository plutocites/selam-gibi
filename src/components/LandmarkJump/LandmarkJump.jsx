import React, { useState } from 'react'
import { LANDMARKS } from '../../data/addis'
import { t } from '../../lib/strings'

// Replaces the original no-op search bar. Landmark names are how people navigate in Addis,
// and this works with no network call.
export const LandmarkJump = ({ flyTo }) => {
  const [id, setId] = useState('')

  const go = () => {
    const place = LANDMARKS.find((l) => l.id === id)
    if (place) flyTo(place.lat, place.lng, 16)
  }

  return (
    <div className="landmarkJump">
      <label htmlFor="landmark">{t('jumpLabel')}</label>
      <div className="landmarkRow">
        <select id="landmark" value={id} onChange={(e) => setId(e.target.value)}>
          <option value="">{t('jumpPlaceholder')}</option>
          {LANDMARKS.map((l) => (
            <option key={l.id} value={l.id}>{l.name}</option>
          ))}
        </select>
        <button className="smallButton" onClick={go} disabled={!id}>{t('jumpButton')}</button>
      </div>
    </div>
  )
}
