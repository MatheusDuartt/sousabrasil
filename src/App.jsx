import { useLenis } from './hooks/useLenis'
import CustomCursor from './components/CustomCursor/CustomCursor.jsx'
import FloatingBackground from './components/FloatingBackground/FloatingBackground.jsx'
import Navbar from './components/Navbar/Navbar.jsx'
import Hero from './components/Hero/Hero.jsx'
import About from './components/About/About.jsx'
import Services from './components/Services/Services.jsx'
import Process from './components/Process/Process.jsx'
import Testimonials from './components/Testimonials/Testimonials.jsx'
import CTA from './components/CTA/CTA.jsx'
import Footer from './components/Footer/Footer.jsx'
import WhatsappFloat from './components/WhatsappFloat/WhatsappFloat.jsx'

export default function App() {
  useLenis()

  return (
    <>
      <CustomCursor />
      <FloatingBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Process />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
      <WhatsappFloat />
    </>
  )
}
