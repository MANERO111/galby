import React from 'react';
import Image from 'next/image';

export default function SynergyHeroSection() {
  return (
    <section className="w-full bg-white font-montserrat antialiased text-[#111111]">
      
      {/* Top Breadcrumb Navigation */}
      <div className="max-w-[95%] mx-auto px-6 pt-6 pb-2">
        <div className="text-[10px] sm:text-[11px] font-medium tracking-widest uppercase text-gray-800 max-md:hidden">
          <span className="border-b border-gray-300 pb-0.5">VOTRE PEAU</span>
        </div>
      </div>

      {/* Main Section Header */}
      <div className="max-w-[85%] mx-auto px-6 pt-4 pb-8 max-md:text-center ">
        <h2 className="text-xl sm:text-2xl md:text-[36px] font-light text-gray-800 tracking-tight leading-tight">
          Comprendre votre peau 
        </h2>
        <h1 className="text-2xl sm:text-3xl md:text-[46px] font-semibold text-black tracking-wide uppercase mt-1">
          pour mieux la traiter
        </h1>
      </div>

      {/* Core Banner Image Container */}
      <div className="max-w-[95%] mx-auto px-4 sm:px-6">
        <div className="relative w-full h-[150px] sm:h-[360px] md:h-[550px] overflow-hidden rounded-xl shadow-sm">
          <Image
            src="/img/peau_hero_pic.png"
            alt="peau hero image"
            fill
            priority
            className=" object-cover "
            // sizes="(max-w-1280px) 100vw, 1280px"
          />
        </div>
      </div>

      {/* Deep-Dive Content Description Footer */}
      <div className="max-w-7xl mx-auto text-center px-6 pt-12 pb-16 md:pt-14 md:pb-20 flex flex-col items-center">
        
        {/* Intro phrase */}
        <p className="text-gray-900 text-[12px] sm:text-[15px] md:text-[22px] font-light mb-4 max-w-7xl">
          <span className="font-semibold">Votre peau est unique. </span> Elle possède son propre équilibre biologique, son microbiote, son niveau de sensibilité et ses besoins spécifiques. Elle évolue avec le temps, l’environnement, le stress et le mode de vie.
        </p>
        <p className="text-gray-900 text-[12px] sm:text-[15px] md:text-[22px] font-light mb-4 max-w-7xl">
           C’est pourquoi une routine efficace ne peut jamais être universelle : <span className="font-semibold">elle doit être adaptée, précise et personnalisée.</span>
        </p>
        <p className="text-gray-900 text-[12px] sm:text-[15px] md:text-[22px] font-light mb-2 max-w-7xl">
          Chez <span className="font-semibold">Galby Dermatech</span>, nous croyons qu’un soin performant commence toujours par une compréhension experte de
        </p>

      </div>

    </section>
  );
}