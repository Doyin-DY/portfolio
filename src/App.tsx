import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import AboutPreview from './components/AboutPreview'
import About from './pages/About'
import Contact from './components/Contact'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<><Hero /><Projects /><AboutPreview /></>} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <Contact />
    </BrowserRouter>
  )
}