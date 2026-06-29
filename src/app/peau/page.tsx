import React from 'react'
import HeroSection from './components/hero'
import SkinNeedsSection from './components/skinneeds'
import SkinAISection from './components/skinAi'
import SkinAIProtocolSection from './components/skinProtocol'
function Peau() {
  return (
    <main className='bg-white'>
    <HeroSection />
    <SkinNeedsSection />
    <SkinAISection />
    <SkinAIProtocolSection />
    </main>
  )
}

export default Peau