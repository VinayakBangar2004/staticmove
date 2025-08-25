import React from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import ServiceDetails from './pages/ServiceDetails.jsx'
import Machines from './pages/Machines.jsx'
import Updates from './pages/Updates.jsx'
import Contact from './pages/Contact.jsx'
import './styles.css'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about-us', element: <About /> },
      { path: 'our-services', element: <Services /> },
      { path: 'services/:slug', element: <ServiceDetails /> },
      { path: 'machineries-equipments', element: <Machines /> },
      { path: 'latest-updates', element: <Updates /> },
      { path: 'contact-us', element: <Contact /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
