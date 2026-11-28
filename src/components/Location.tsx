import { useState } from 'react'
import { MapPin, Map } from 'lucide-react'
import { business, fullAddress, mapsUrl } from '../data/business'
import { WhatsAppLink } from './ui'

export function Location() {
  const [mapLoaded, setMapLoaded] = useState(false)
  return (
    <div className="contact-card location-card" data-reveal>
      <div className="contact-card-heading">
        <MapPin size={23} />
        <h3>Venha até a Kaykão</h3>
      </div>
      <address>
        <strong>{business.address.street}</strong>
        <span>
          {business.address.neighborhood} · {business.address.city}, {business.address.state}
        </span>
        <span>CEP {business.address.postalCode}</span>
      </address>
      <WhatsAppLink className="button-text contact-phone">{business.phoneDisplay}</WhatsAppLink>
      <div className="map-panel">
        {mapLoaded ? (
          <iframe
            title="Localização da Kaykão no Google Maps"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(fullAddress)}&z=16&output=embed`}
            width="600"
            height="220"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <button type="button" className="map-load" onClick={() => setMapLoaded(true)}>
            <MapPin size={29} />
            <span>Ver localização no mapa</span>
            <small>Carregar Google Maps</small>
          </button>
        )}
      </div>
      <a
        className="button button-outline maps-link"
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Map size={18} /> Abrir no Google Maps
      </a>
    </div>
  )
}
