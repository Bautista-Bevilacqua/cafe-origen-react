import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ItemDetailContainer from './components/ItemDetailContainer.jsx'
import ItemListContainer from './components/ItemListContainer.jsx'
import Layout from './components/Layout.jsx'
import Message from './components/Message.jsx'
import NotFound from './components/NotFound.jsx'
import { isFirebaseConfigured } from './firebase/config.js'

function App() {
  if (!isFirebaseConfigured) {
    return (
      <main className="page">
        <Message isError title="La tienda no está disponible">
          Falta configurar la conexión con Firebase. Revisá las variables de entorno del proyecto.
        </Message>
      </main>
    )
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route
            path="/"
            element={<ItemListContainer greeting="Café de origen, recién tostado para tu casa" />}
          />
          <Route path="/category/:id" element={<ItemListContainer />} />
          <Route path="/item/:id" element={<ItemDetailContainer />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
