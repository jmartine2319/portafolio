import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import Inicio from './components/inicio/inicio.jsx'
import Encabezado from './components/encabezado/Encabezado.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Tecnologia from './components/tecnologias/tecnologia.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />, // Aquí puedes anidar tu App
    children: [
      {
        path: '/',
        element: <Inicio />,
      },
      {
        path: '/tecnologia',
        element: <Tecnologia />,
      },
    ],
  },
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
