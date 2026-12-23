import { useState } from 'react'
import { validateDelivery } from '../utils/validators.js'
import FormField from './FormField.jsx'

const EMPTY_DELIVERY = { fullName: '', phone: '', address: '', city: '', notes: '' }

function CheckoutForm({ onConfirm, submitting }) {
  const [values, setValues] = useState(EMPTY_DELIVERY)
  const [errors, setErrors] = useState({})

  const handleChange = ({ target }) => {
    setValues({ ...values, [target.name]: target.value })
    setErrors({ ...errors, [target.name]: '' })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const newErrors = validateDelivery(values)
    setErrors(newErrors)
    if (Object.keys(newErrors).length === 0) onConfirm(values)
  }

  const getFieldProps = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: handleChange,
    disabled: submitting,
  })

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <h2>Datos de entrega</h2>
      <FormField label="Nombre y apellido" autoComplete="name" {...getFieldProps('fullName')} />
      <FormField label="Teléfono" type="tel" autoComplete="tel" {...getFieldProps('phone')} />
      <FormField label="Dirección" autoComplete="street-address" {...getFieldProps('address')} />
      <FormField label="Ciudad" autoComplete="address-level2" {...getFieldProps('city')} />
      <FormField label="Notas para la entrega (opcional)" as="textarea" {...getFieldProps('notes')} />
      <button type="submit" className="button button--block" disabled={submitting}>
        {submitting ? 'Generando tu orden…' : 'Confirmar compra'}
      </button>
    </form>
  )
}

export default CheckoutForm
