import React from 'react'
import { PinListItem } from '../PinListItem/PinListItem'
import { t } from '../../lib/strings'

export const PinList = ({ pins, highlightedPinId, setHighlightedPinId, flyTo }) => (
  <div className="pinList">
    <h3 className="pinsHeading">{t('pinsHeading')}</h3>
    {pins.length === 0 && <p className="empty">{t('pinsEmpty')}</p>}
    {pins.map((pin) => (
      <PinListItem
        key={pin.id}
        pin={pin}
        highlightedPinId={highlightedPinId}
        setHighlightedPinId={setHighlightedPinId}
        flyTo={flyTo}
      />
    ))}
  </div>
)
