import Hero from '@/components/sections/Hero'
import ServicesPreview from '@/components/sections/ServicesPreview'
import Process from '@/components/sections/Process'
import About from '@/components/sections/About'
import ContactSection from '@/components/sections/ContactSection'
import FAQ from '@/components/sections/FAQ'

export default function Home() {
  return (
    <>
      <Hero />
      <div id="servicos">
        <ServicesPreview />
      </div>
      <div id="processo">
        <Process />
      </div>
      <div id="sobre">
        <About />
      </div>
      <ContactSection />
      <FAQ />
    </>
  )
}

