// Nombre visible de cada categoría. La clave es el valor del campo "category" en Firestore.
export const CATEGORY_LABELS = {
  'cafe-en-grano': 'Café en grano',
  capsulas: 'Cápsulas',
  accesorios: 'Accesorios',
  infusiones: 'Infusiones',
}

export const getCategoryLabel = (id) => CATEGORY_LABELS[id] ?? id
