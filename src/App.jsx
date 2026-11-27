import About from './sections/About'
import Appointment from './sections/Appointment'
import Featured from './sections/Featured'
import Home from './sections/Home'
import Services from './sections/Services'
import Testimonials from './sections/Testimonials'
import CallToAction from './sections/CallToAction'
import Footer from './sections/Footer'
import PropertyDetails from './pages/PropertyDetails'
import Properties from './pages/Properties'
import Admin from './pages/Admin'
import { useEffect, useState } from 'react'
import { getPropertyBySlug } from './lib/cms'

function PublicPropertyDetails({ slug }) {
  const [property, setProperty] = useState(undefined)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  useEffect(() => {
    let active = true
    getPropertyBySlug(slug)
      .then((data) => {
        if (!active) return
        setProperty(data)
        setError(null)
      })
      .catch((loadError) => {
        if (!active) return
        console.error("Unable to load public property details.", loadError)
        setError(loadError)
        setProperty(null)
      })
      .finally(() => active && setLoading(false))
    return () => { active = false }
  }, [slug])
  if (loading && !property) return <main className="flex min-h-screen items-center justify-center text-gray-500">Loading property...</main>
  return <PropertyDetails property={property} error={error} />
}

function App() {
  if (window.location.pathname === '/admin' || window.location.pathname === '/admin/') {
    return <Admin />
  }
  if (window.location.pathname === '/properties' || window.location.pathname === '/properties/') {
    return <Properties />
  }

  const propertySlug = window.location.pathname.match(/^\/properties\/([^/]+)\/?$/)?.[1]

  if (propertySlug) {
    return <PublicPropertyDetails slug={propertySlug} />
  }

  return (
    <>
      <Home />
      <Featured />
      <Services />
      <About />
      <Appointment />
      <Testimonials />
      <CallToAction />
      <Footer />
    </>
  )
}

export default App
