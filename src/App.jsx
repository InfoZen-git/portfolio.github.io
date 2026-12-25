import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ScrollProgress from './components/layout/ScrollProgress'
import Hero from './components/sections/Hero'
import Journey from './components/sections/Journey'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Homelab from './components/sections/Homelab'
import Ventures from './components/sections/Ventures'
import Content from './components/sections/Content'
import Contact from './components/sections/Contact'

export default function App() {
  return (
    <>
      <a
        href="#parcours"
        className="fixed top-2 left-2 z-[70] -translate-y-20 rounded-full bg-slate-100 px-5 py-3 text-sm font-semibold text-void focus:translate-y-0"
      >
        Aller au contenu
      </a>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Journey />
        <Skills />
        <Projects />
        <Homelab />
        <Ventures />
        <Content />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
