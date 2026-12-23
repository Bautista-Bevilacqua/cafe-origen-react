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
