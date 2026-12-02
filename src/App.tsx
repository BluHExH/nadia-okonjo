import { CustomCursor } from './components/CustomCursor'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { LogoMarquee } from './components/LogoMarquee'
import { WhatIDo } from './components/WhatIDo'
import { Talks } from './components/Talks'
import { SelectedWork } from './components/SelectedWork'
import { Writing } from './components/Writing'
import { Numbers } from './components/Numbers'
import { Quote } from './components/Quote'
import { Bio } from './components/Bio'
import { Booking } from './components/Booking'
import { Footer } from './components/Footer'

function App() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <LogoMarquee />
        <WhatIDo />
        <Talks />
        <SelectedWork />
        <Writing />
        <Numbers />
        <Quote />
        <Bio />
        <Booking />
      </main>
      <Footer />
    </>
  )
}

export default App
