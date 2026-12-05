import React, { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import { NewPinForm } from '../NewPinForm/NewPinForm'
import { ADDIS_CENTER, ADDIS_ZOOM, PIN_TYPES } from '../../data/addis'
import { t } from '../../lib/strings'

// Coloured dot icons, built in CSS so we don't depend on Leaflet's default image assets.
const dotIcon = (color, highlighted) =>
  L.divIcon({
    className: 'pinDot',
    html: `<span style="background:${color};opacity:${highlighted ? 1 : 0.8};transform:scale(${highlighted ? 1.3 : 1})"></span>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  })

const MapController = ({ focus, onMapClick }) => {
  const map = useMap()
  useEffect(() => {
    if (focus) map.flyTo([focus.lat, focus.lng], focus.zoom)
  }, [focus, map])
  useMapEvents({ click: (e) => onMapClick(e.latlng) })
  return null
}

export const Map = ({ pins, addPin, focus, flyTo, highlightedPinId, setHighlightedPinId }) => {
  const [pending, setPending] = useState(null) // { lat, lng }

  const locate = () => {
    navigator.geolocation?.getCurrentPosition(
      (pos) => flyTo(pos.coords.latitude, pos.coords.longitude, 16),
      () => null
    )
  }

  return (
    <div className="map">
      <button className="locate" onClick={locate} title={t('locateTitle')}>
        <img src="/home-run.svg" alt={t('locateTitle')} />
      </button>

      <MapContainer center={ADDIS_CENTER} zoom={ADDIS_ZOOM} className="leafletMap">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
        />
        <MapController focus={focus} onMapClick={(ll) => setPending({ lat: ll.lat, lng: ll.lng })} />

        {pins.map((pin) => (
          <Marker
            key={pin.id}
            position={[pin.latitude, pin.longitude]}
            icon={dotIcon(PIN_TYPES[pin.type]?.color ?? '#999', pin.id === highlightedPinId)}
            eventHandlers={{ mouseover: () => setHighlightedPinId(pin.id) }}
          >
            <Popup>
              <strong>{t(`type.${pin.type}`)}</strong>
              <br />
              {pin.description}
            </Popup>
          </Marker>
        ))}

        {pending && (
          <Popup position={[pending.lat, pending.lng]} eventHandlers={{ remove: () => setPending(null) }}>
            <NewPinForm
              lat={pending.lat}
              lng={pending.lng}
              onCancel={() => setPending(null)}
              onSubmit={(pin) => {
                addPin(pin)
                setPending(null)
              }}
            />
          </Popup>
        )}
      </MapContainer>
    </div>
  )
}
