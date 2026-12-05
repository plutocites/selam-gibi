import React, { useState } from 'react'
import { Routes, Route, BrowserRouter } from 'react-router-dom'
import { Map } from './components/Map/Map'
import { SideBar } from './components/SideBar/SideBar'
import { Resources } from './components/Resources/Resources'
import * as pinStore from './lib/pinStore'

export const App = () => {
  const [pins, setPins] = useState(() => pinStore.loadPins())
  const [highlightedPinId, setHighlightedPinId] = useState()
  const [focus, setFocus] = useState(null) // { lat, lng, zoom, key }

  const flyTo = (lat, lng, zoom = 16) => setFocus({ lat, lng, zoom, key: Date.now() })
  const addPin = (pin) => setPins(pinStore.addPin(pin))
  const resetPins = () => setPins(pinStore.resetPins())

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <div className="home">
                <SideBar
                  pins={pins}
                  highlightedPinId={highlightedPinId}
                  setHighlightedPinId={setHighlightedPinId}
                  flyTo={flyTo}
                  resetPins={resetPins}
                />
                <Map
                  pins={pins}
                  addPin={addPin}
                  focus={focus}
                  flyTo={flyTo}
                  highlightedPinId={highlightedPinId}
                  setHighlightedPinId={setHighlightedPinId}
                />
              </div>
            }
          />
          <Route path="/resources" element={<Resources />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}
