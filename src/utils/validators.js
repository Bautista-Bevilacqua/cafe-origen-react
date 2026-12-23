const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const validateEmail = (email) => {
  if (!email.trim()) return 'Ingresá tu email.'
  if (!EMAIL_PATTERN.test(email.trim())) return 'El formato del email no es válido.'
  return ''
}

// Cada validador devuelve un objeto solo con los campos que tienen error.
const onlyErrors = (errors) =>
  Object.fromEntries(Object.entries(errors).filter(([, message]) => message))

export const validateLogin = ({ email, password }) =>
  onlyErrors({
    email: validateEmail(email),
    password: password ? '' : 'Ingresá tu contraseña.',
  })

export const validateRegister = ({ email, password, confirmPassword }) =>
  onlyErrors({
    email: validateEmail(email),
    password: password.length < 6 ? 'La contraseña debe tener al menos 6 caracteres.' : '',
    confirmPassword: password === confirmPassword ? '' : 'Las contraseñas no coinciden.',
  })

const countDigits = (text) => text.replace(/\D/g, '').length

export const validateDelivery = ({ fullName, phone, address, city }) =>
  onlyErrors({
    fullName: fullName.trim().includes(' ') ? '' : 'Ingresá tu nombre y apellido.',
    phone: countDigits(phone) >= 8 ? '' : 'Ingresá un teléfono con al menos 8 números.',
    address: address.trim() ? '' : 'Ingresá la dirección de entrega.',
    city: city.trim() ? '' : 'Ingresá la ciudad.',
  })
