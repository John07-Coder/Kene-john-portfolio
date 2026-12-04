import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Directions from './components/Directions.jsx'
import Footer from './components/Footer.jsx'
import Glow from './components/Glow.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import Ribbon from './components/Ribbon.jsx'
import Stack from './components/Stack.jsx'
import { useReveal } from './hooks/useReveal.js'

export default function App() {
  useReveal()

  return (
    <>
      <Glow />
      <Header />
      <main id="top">
        <Hero />
        <Ribbon />
        <About />
        <Projects />
        <Stack />
        <Directions />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
