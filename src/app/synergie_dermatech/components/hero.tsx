import React from 'react';
import Image from 'next/image';

export default function SynergyHeroSection() {
  return (
    <section className="w-full bg-white font-montserrat antialiased text-[#111111]">
      
      {/* Top Breadcrumb Navigation */}
      <div className="max-w-[95%] mx-auto px-6 pt-6 md:pb-2">
        <div className="text-[10px] sm:text-[11px] font-medium tracking-widest uppercase text-gray-800 max-md:hidden">
          <span className="border-b border-gray-300 pb-0.5">La Synergie Dermatech</span>
        </div>
      </div>

      {/* Main Section Header */}
      <div className="max-w-[90%] mx-auto px-6 md:pt-4 md:pb-8 pb-4 max-md:text-center">
        <h2 className="text-xl sm:text-2xl md:text-[36px] font-light text-gray-800 tracking-tight ">
          Notre Plus —
        </h2>
        <h1 className="text-2xl sm:text-3xl md:text-[46px] font-semibold text-black tracking-wide uppercase mt-1">
          La Synergie Dermatech
        </h1>
      </div>

      {/* Core Banner Image Container */}
      <div className="max-w-[95%] mx-auto px-4 sm:px-6">
        <div className="relative w-full h-[150px] sm:h-[360px] md:h-[450px] overflow-hidden md:rounded-xl rounded-sm shadow-sm">
          <Image
            src="/img/dermate.png"
            alt="La Synergie Dermatech complex interaction graphic"
            fill
            priority
            className="object-cover"
            sizes="(max-w-1280px) 100vw, 1280px"
          />
        </div>
      </div>

      {/* Deep-Dive Content Description Footer */}
      <div className="max-w-7xl mx-auto text-center px-6 pt-12 pb-6 md:pt-14 md:pb-20 flex flex-col items-center">
        
        {/* Intro phrase */}
        <p className="text-gray-900 text-[11px] sm:text-[15px] md:text-[22px] font-light mb-2 max-w-6xl">
          Ce qui distingue Galby Dermatech, ce n’est pas seulement ce que contiennent nos formules...
        </p>
        {/* Core dynamic branding header */}
        <h3 className="text-[12px] sm:text-[19px] md:text-[28px] font-semibold tracking-[0.16em] text-black uppercase mb-4 max-w-7xl leading-snug">
          c’est la manière dont chaque composant agit ensemble.
        </h3>
        <p className="text-gray-900 text-[11px] sm:text-[15px] md:text-[22px] font-light mb-2 max-w-6xl">
          Notre différence repose sur une signature scientifique exclusive :
        </p>  
            <img 
            src="/img/synergie_logo.png"
            alt="La Synergie Dermatech Signature"
            className="object-contain md:w-250 md:h-50 w-75 h-15"
        />
   
        {/* Explanatory Paragraph block */}
        <div className="text-gray-900 text-[11px] sm:text-[14px] md:text-[22px] font-normal leading-relaxed max-w-6xl space-y-1">
          <p>
            Une architecture de soin avancée qui associe plusieurs dimensions d’efficacité pour offrir à la peau une réponse complète, intelligente et respectueuse.
          </p>
        </div>

      </div>

    </section>
  );
}