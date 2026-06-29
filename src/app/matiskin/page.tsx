"use client";

import HeroSection from './components/hero';
import MatiskinExpertSection from './components/expert';
import RoutineGrid from './components/routine';


export default function Matiskin() {
  return (
    <main className='w-full bg-white mx-auto'>
      <HeroSection />
      <MatiskinExpertSection />
      <RoutineGrid />
    </main>
  );
}