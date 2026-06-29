import React from 'react'
import HeroSection from './components/hero';
import HydraskinExpertSection from './components/expert';
import RoutineGrid from './components/routine';


function HydraSkin() {
  return (
    <main className='w-full bg-white mx-auto'>
      <HeroSection />
      <HydraskinExpertSection />
      <RoutineGrid />
    </main>
  )
}

export default HydraSkin;
