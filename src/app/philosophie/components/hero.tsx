import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full max-md:h-[40vh] overflow-hidden bg-black text-white select-none">
      
      {/* 1. Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/img/marque_hero.png" // Replace with your actual image path
          alt="Galby Dermatech Background"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Optional: Subtle overlay to ensure text readability if the image is too bright */}
        {/* <div className="absolute inset-0 bg-black/20" /> */}
      </div>

      {/* 2. Top Navigation Breadcrumbs */}
      <nav className="absolute top-0 left-0 z-10 p-6 md:p-10 uppercase tracking-widest text-[10px] md:text-xs max-sm:hidden  text-gray-300 font-light">
        <div className="flex items-center space-x-2">
          <Link href="/la-marque" className="hover:text-white underline underline-offset-4 transition-colors">
            La Marque
          </Link>
          <span>&gt;</span>
          <span className="text-gray-400 font-normal">Philosophie Galby Dermatech</span>
        </div>
      </nav>

      {/* 3. Bottom Scroll Indicator */}
      <div className="absolute bottom-0 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center space-y-3 pointer-events-none">
        {/* Custom Icon Container */}
        <div className="relative max-sm:w-40 max-sm:h-40 w-60 h-60 ">
          <Image 
            src="/img/Group_229_w.png" // Replace with your actual icon path
            alt="Scroll icon"
            fill
            className="object-contain "
          />
        </div>
        
        {/* Scroll Text */}
        {/* <span className="uppercase tracking-[0.2em] text-[10px] md:text-xs text-gray-300 font-light text-center whitespace-nowrap">
          Défiler pour découvrir
        </span> */}
      </div>

    </section>
  );
}