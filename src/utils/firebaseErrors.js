const MESSAGES = {
  'permission-denied': 'No tenés permiso para hacer esta operación.',
  unavailable: 'No pudimos conectarnos con el servidor. Revisá tu conexión e intentá de nuevo.',
}

const DEFAULT_MESSAGE = 'Ocurrió un error inesperado. Intentá de nuevo en unos minutos.'

export const getErrorMessage = (error) => MESSAGES[error?.code] ?? DEFAULT_MESSAGE
