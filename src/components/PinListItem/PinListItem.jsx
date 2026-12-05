import React from 'react'
import { PIN_TYPES } from '../../data/addis'
import { t } from '../../lib/strings'

export const PinListItem = ({ pin, highlightedPinId, setHighlightedPinId, flyTo }) => {
  const color = PIN_TYPES[pin.type]?.color ?? '#999'
  return (
    <div
      className={`pinListItem ${pin.id === highlightedPinId ? 'highlighted' : ''}`}
      onMouseEnter={() => setHighlightedPinId(pin.id)}
      onClick={() => flyTo(pin.latitude, pin.longitude, 17)}
    >
      <div className="circle" style={{ backgroundColor: color }} />
      <div className="pinText">
        <div className="pinType">
          {t(`type.${pin.type}`)}
          {pin.seed && <span className="badge">{t('demoBadge')}</span>}
        </div>
        <div className="description">{pin.description}</div>
      </div>
    </div>
  )
}
