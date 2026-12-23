// Carga inicial de productos en Firestore. Uso: npm run seed
// Necesita serviceAccountKey.json en la raíz del proyecto (nunca se sube al repositorio).
import { readFile } from 'node:fs/promises'
import { cert, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'

const readJson = async (path) => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'))

async function seed() {
  const serviceAccount = await readJson('../serviceAccountKey.json')
  const products = await readJson('./products.json')
  const db = getFirestore(initializeApp({ credential: cert(serviceAccount) }))
  const batch = db.batch()

  // El id es fijo: ejecutar el script de nuevo actualiza los productos sin duplicarlos.
  products.forEach(({ id, ...product }) => {
    batch.set(db.collection('products').doc(id), { ...product, image: `/images/${id}.webp` })
  })

  await batch.commit()
  process.stdout.write(`Se cargaron ${products.length} productos en "products".\n`)
}

try {
  await seed()
} catch (error) {
  const reason =
    error.code === 'ENOENT'
      ? 'falta serviceAccountKey.json en la raíz del proyecto.'
      : error.message
  process.stderr.write(`No se pudieron cargar los productos: ${reason}\n`)
  process.exitCode = 1
}
