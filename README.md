# Café Origen

E-commerce de café de especialidad, cápsulas, accesorios e infusiones. Es la entrega final del curso de React de Coderhouse.

**Tienda online:** https://cafe-origen-react.vercel.app

Permite recorrer el catálogo por categorías, ver el detalle de cada producto, armar un carrito respetando el stock, crear una cuenta y generar una orden de compra que se guarda en Firestore.

## Tecnologías

- React 19 y Vite (JavaScript)
- React Router (`react-router-dom`)
- Firebase: Cloud Firestore y Authentication (email y contraseña)
- Context API para el carrito y la sesión
- CSS propio, con tipografías instaladas por npm (Fontsource)
- Vercel para el despliegue

## Instalación y ejecución

Requiere Node.js 22 o superior.

```bash
npm install
```

Copiá `.env.example` como `.env` y completalo con los datos de tu proyecto de Firebase. Después:

```bash
npm run dev
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la versión de producción en `dist` |
| `npm run preview` | Sirve localmente la versión de producción |
| `npm run lint` | Revisa el código |
| `npm run seed` | Carga los productos iniciales en Firestore |

## Variables de entorno

| Variable | Dato de la configuración de Firebase |
| --- | --- |
| `VITE_FIREBASE_API_KEY` | `apiKey` |
| `VITE_FIREBASE_AUTH_DOMAIN` | `authDomain` |
| `VITE_FIREBASE_PROJECT_ID` | `projectId` |
| `VITE_FIREBASE_STORAGE_BUCKET` | `storageBucket` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | `messagingSenderId` |
| `VITE_FIREBASE_APP_ID` | `appId` |

## Configuración de Firebase

1. Crear un proyecto y registrar una app web.
2. Habilitar **Authentication** con el proveedor **Correo electrónico/contraseña**.
3. Crear la base de **Cloud Firestore** y publicar el contenido de `firestore.rules`.
4. Descargar una clave de cuenta de servicio, guardarla en la raíz como `serviceAccountKey.json` (está en `.gitignore`) y ejecutar `npm run seed`.

El script usa ids fijos: si se ejecuta de nuevo, actualiza los productos sin duplicarlos y restablece su stock.

## Colecciones de Firestore

### `products`

Lectura pública. Desde la aplicación no se puede escribir.

```json
{
  "title": "Colombia Huila 250 g",
  "description": "Grano 100 % arábica del sur de Colombia, con tueste medio...",
  "price": 11500,
  "image": "/images/colombia-huila.webp",
  "category": "cafe-en-grano",
  "stock": 20
}
```

Valores de `category`: `cafe-en-grano`, `capsulas`, `accesorios` e `infusiones`.

### `orders`

Cada usuario autenticado puede crear y leer únicamente sus propias órdenes.

```json
{
  "uid": "uid-del-usuario",
  "email": "cliente@ejemplo.com",
  "delivery": {
    "fullName": "Ana Pérez",
    "phone": "11 5555 4444",
    "address": "Rivadavia 100",
    "city": "Rosario",
    "notes": ""
  },
  "items": [
    { "id": "colombia-huila", "title": "Colombia Huila 250 g", "price": 11500, "quantity": 2 }
  ],
  "total": 23000,
  "createdAt": "Timestamp del servidor"
}
```

El stock se controla al agregar al carrito y otra vez antes de crear la orden. La compra no lo descuenta, porque las reglas bloquean la escritura de productos desde el cliente; para eso haría falta un backend, por ejemplo Cloud Functions.

## Estructura

```
src/
  components/   Componentes contenedores y de presentación
  context/      CartContext y AuthContext
  firebase/     Inicialización de Firebase
  hooks/        useDocumentTitle
  services/     Consultas de productos y creación de órdenes
  utils/        Validaciones, mensajes de error y formatos
scripts/        Carga inicial de productos
public/images/  Ilustraciones de los productos
```
