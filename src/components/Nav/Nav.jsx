import React from 'react'
import { Link } from 'react-router-dom'
import { t } from '../../lib/strings'

export const Nav = () => (
  <div className="nav">
    <h2 className="logo">{t('appName')}</h2>
    <div className="nav-links">
      <Link to="/" className="navEl">{t('navHome')}</Link>
      <Link to="/resources" className="navEl">{t('navResources')}</Link>
    </div>
  </div>
)
