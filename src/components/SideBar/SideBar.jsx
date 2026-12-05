import React from 'react'
import { Nav } from '../Nav/Nav'
import { PinList } from '../PinList/PinList'
import { LandmarkJump } from '../LandmarkJump/LandmarkJump'
import { t } from '../../lib/strings'

export const SideBar = ({ pins, highlightedPinId, setHighlightedPinId, flyTo, resetPins }) => (
  <div className="sideBar">
    <Nav />
    <LandmarkJump flyTo={flyTo} />
    <PinList
      pins={pins}
      highlightedPinId={highlightedPinId}
      setHighlightedPinId={setHighlightedPinId}
      flyTo={flyTo}
    />
    <button className="linkButton" onClick={resetPins}>{t('resetDemo')}</button>
  </div>
)
