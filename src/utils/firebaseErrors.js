const CONNECTION_MESSAGE =
  'No pudimos conectarnos con el servidor. Revisá tu conexión e intentá de nuevo.'
const CREDENTIALS_MESSAGE = 'El email o la contraseña no son correctos.'

const MESSAGES = {
  'permission-denied': 'No tenés permiso para hacer esta operación.',
  unavailable: CONNECTION_MESSAGE,
  // Firestore Lite informa así los cortes de conexión.
  unknown: CONNECTION_MESSAGE,
  'auth/network-request-failed': CONNECTION_MESSAGE,
  'auth/invalid-credential': CREDENTIALS_MESSAGE,
  'auth/user-not-found': CREDENTIALS_MESSAGE,
  'auth/wrong-password': CREDENTIALS_MESSAGE,
  'auth/invalid-email': 'El formato del email no es válido.',
  'auth/email-already-in-use': 'Ya existe una cuenta con ese email. Probá iniciar sesión.',
  'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
  'auth/user-disabled': 'Esta cuenta está deshabilitada.',
  'auth/too-many-requests': 'Hubo demasiados intentos. Esperá unos minutos y probá de nuevo.',
  'auth/operation-not-allowed': 'El ingreso con email y contraseña no está habilitado.',
}

const DEFAULT_MESSAGE = 'Ocurrió un error inesperado. Intentá de nuevo en unos minutos.'

export function getErrorMessage(error) {
  // Los errores del carrito ya vienen con un mensaje en español.
  if (error?.code === 'order/invalid-cart') return error.message
  return MESSAGES[error?.code] ?? DEFAULT_MESSAGE
}
