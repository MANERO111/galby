import React from 'react';
import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="w-full bg-white font-montserrat text-[#111111] ">
      {/* Top Mini Navigation */}
      <div className="max-w-[95%] mx-auto px-6 pt-6 pb-4 max-md:hidden">
        <div className="flex gap-8 text-[11px] font-medium tracking-widest uppercase text-gray-500">
          <a href="#la-marque" className="hover:text-black transition-colors duration-200">
            La Marque
          </a>
          <a href="#la-suisse" className="hover:text-black border-b border-black pb-0.5 transition-colors duration-200">
            La Suisse
          </a>
        </div>
      </div>

      {/* Hero Image Container */}
      <div className="max-w-[95%] mx-auto px-4 sm:px-6">
        <div className="relative w-full h-[170px] sm:h-[360px] md:h-[430px] overflow-hidden md:rounded-xl shadow-sm">
          <Image
            src="/img/suisse_hero.jpg"
            alt="Swiss landscape with flag"
            fill
            priority
            className="object-cover"
            sizes="(max-w-1280px) 100vw, 1280px"
          />
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto text-center px-6 pt-4 pb-4 md:pt-16 md:pb-24">
        {/* Red Heading */}
        <h1 className="text-xl sm:text-3xl md:text-[38px] font-bold text-[#cc1111] tracking-tight md:mb-4">
          Pourquoi la Suisse ?
        </h1>
        
        {/* Subtitle / Tagline */}
        <p className="text-xs  sm:text-2xl md:text-[28px] font-semibold leading-tight text-gray-900 tracking-tight max-w-3xl mx-auto">
          L&apos;excellence, la précision et la confiance — <br className="hidden sm:inline" />
          <span className="font-normal text-gray-700">au service de votre peau.</span>
        </p>
      </div>
    </section>
  );
}