import React, { useState } from 'react'
import { PIN_TYPES } from '../../data/addis'
import { t } from '../../lib/strings'

export const NewPinForm = ({ lat, lng, onSubmit, onCancel }) => {
  const [description, setDescription] = useState('')
  const [type, setType] = useState('no_streetlight')

  const submit = (e) => {
    e.preventDefault()
    if (description.trim().length < 2) return
    onSubmit({ description: description.trim(), type, latitude: lat, longitude: lng })
  }

  return (
    <form className="newPinForm" onSubmit={submit}>
      <div className="newPinTopBar">{t('formTitle')}</div>
      <label>{t('formDescription')}</label>
      <input
        className="descriptionInput"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
        minLength={2}
        autoFocus
      />
      <label>{t('formType')}</label>
      <select value={type} onChange={(e) => setType(e.target.value)}>
        {Object.keys(PIN_TYPES).map((id) => (
          <option key={id} value={id}>{t(`type.${id}`)}</option>
        ))}
      </select>
      <div className="formButtons">
        <button type="button" className="linkButton" onClick={onCancel}>{t('formCancel')}</button>
        <button type="submit" className="smallButton">{t('formPost')}</button>
      </div>
    </form>
  )
}
