import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router'
import NavBar from './components/NavBar/NavBar'
import ContactBar from './components/ContactBar/ContactBar'
import Footer from './components/Footer/Footer'
import Home from './pages/Home'
import WhatWeDo from './pages/WhatWeDo'
import Industries from './pages/Industries'
import OurWork from './pages/OurWork'
import Insights from './pages/Insights'
import Article from './pages/Article'
import AboutUs from './pages/AboutUs'
import ContactUs from './pages/ContactUs'
import { routes } from './routes'
import './App.css'

const pages = {
  home: <Home />,
  services: <WhatWeDo />,
  industries: <Industries />,
  projects: <OurWork />,
  insights: <Insights />,
  about: <AboutUs />,
  contact: <ContactUs />,
}

const App = () => {
  const { pathname, hash } = useLocation()
  const navigate = useNavigate()

  // Old links such as "#contact" now open the matching page.
  useEffect(() => {
    const target = routes.find((route) => route.legacyHash === hash)
    if (target) navigate(target.path, { replace: true })
  }, [hash, navigate])

  // A new page starts at the top.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <>
      <ContactBar />
      <NavBar />

      <main className="App">
        <Routes>
          {routes.map(({ path, key }) => (
            <Route key={key} path={path} element={pages[key]} />
          ))}
          <Route path="/insights/:slug" element={<Article />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App