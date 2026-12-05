import React from 'react'
import { Nav } from '../Nav/Nav'
import { t, strings } from '../../lib/strings'

// Emergency numbers are placeholders from general knowledge; verify before shipping.
const NUMBERS = [
  { key: 'police', number: '991' },
  { key: 'ambulance', number: '907' },
  { key: 'fire', number: '939' },
  { key: 'genderbasedviolence', number: '7711' },
  { key: 'womanslegalaid', number: '6388' },
]

export const Resources = () => (
  <>
    <Nav />
    <div className="resources">
      <h1 className="resource-header">{t('resourcesTitle')}</h1>

      <h2>{t('emergencyHeading')}</h2>
      <ul className="emergencyList">
        {NUMBERS.map((n) => (
          <li key={n.key}>
            <span>{t(n.key)}</span>
            <a href={`tel:${n.number}`}>{n.number}</a>
          </li>
        ))}
      </ul>
      <p className="note">{t('emergencyNote')}</p>

      <h2>{t('tipsHeading')}</h2>
      <ul className="tips">
        {strings.en.tips.map((tip) => (
          <li key={tip}>{tip}</li>
        ))}
      </ul>
    </div>
  </>
)
