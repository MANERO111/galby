import React from 'react';
import Image from 'next/image';

export default function SkinAIProtocolSection() {
  // Data for the 4 heart-step indicators
  const steps = [
    { text: "Comprendre votre peau en profondeur" },
    { text: "Détecter ses déséquilibres réels" },
    { text: "Recevoir une recommandation personnalisée" },
    { text: "Adopter une routine sur mesure" }
  ];

  // Data for the 3 product ranges
  const protocols = [
    {
      title: "Hydraskin",
      subtitle: "rééquilibrer et hydrater",
      imgSrc: "/img/pic1.png", // Replace with your actual image path
      alt: "Hydraskin product line"
    },
    {
      title: "Matiskin",
      subtitle: "purifier et réguler",
      imgSrc: "/img/hero4.png", // Replace with your actual image path
      alt: "Matiskin product line"
    },
    {
      title: "Uniskin",
      subtitle: "corriger et unifier",
      imgSrc: "/img/uniskin_pic.png", // Replace with your actual image path
      alt: "Uniskin product line"
    }
  ];

  return (
    <section className="w-full bg-white py-1 md:py-16 text-gray-900 font-montserrat select-none pb-50 md:pb-50">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center">
        
        {/* 1. TOP HEADER WITH ICON */}
        <div className="flex items-center justify-center gap-2 md:gap-3 mb-8 md:mb-12">
          <div className="text-[#D98E84] w-6 h-6 md:w-7 md:h-7 flex-shrink-0">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
              <path d="M3 7V5a2 2 0 0 1 2-2h2" />
              <path d="M17 3h2a2 2 0 0 1 2 2v2" />
              <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
              <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </div>
          <h2 className="text-lg md:text-3xl font-semibold tracking-wide">
            SKIN AI vous permet de :
          </h2>
        </div>

        {/* 2. OVERLAPPING HEART DIAGRAM FLOW */}
        {/* Mobile: Horizontal scrollable chain container / Desktop: Intact layout */}
        <div className="w-full overflow-x-auto no-scrollbar md:overflow-visible flex md:grid md:grid-cols-4 gap-y-8 gap-x-0 items-center px-4 md:px-0 mb-4 md:mb-20 max-w-7xl snapshot-scroll">
          <div className="flex md:contents pb-4 md:pb-0 mx-auto">
            {steps.map((step, index) => (
              <div 
                key={index} 
                className="relative flex-shrink-0 w-[27%] sm:w-[140px]   md:w-auto aspect-[1.1] flex items-center  justify-center -ml-3 first:ml-0 md:-ml-4 lg:-ml-6"
              >
                {/* Your PNG Heart Asset */}
                <Image 
                  src="/img/heartRose.png" 
                  alt="Heart background" 
                  fill 
                  className="object-contain" 
                />
                
                {/* Text Inside Heart */}
                <p className="relative z-10 text-center px-4 md:px-6 text-[7px] sm:text-xs md:text-xl font-semibold text-gray-950 max-w-[130px] md:max-w-[230px] mb-4 md:mb-12 leading-snug">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. MIDDLE HEADER DESCRIPTION */}
        <div className="text-center max-w-6xl mb-10 md:mb-12 px-2">
          <h3 className="text-lg md:text-3xl font-bold mb-2 md:mb-3 tracking-wide">
            Votre protocole personnalisé
          </h3>
          <p className="text-sm md:text-2xl text-gray-900 leading-relaxed">
            Suite à votre diagnostic, SKIN AI vous guide vers le protocole Galby Dermatech le plus adapté :
          </p>
        </div>

        {/* 4. PRODUCT CARDS GRID */}
        {/* Adjusted mobile view to display portrait orientation naturally */}
        <div className="w-full grid grid-cols-3 md:gap-6 lg:gap-10 mb-12 md:mb-16">
          {protocols.map((proto, index) => (
            <div key={index} className="flex flex-col items-center text-center group px-2 sm:px-0">
              <div className="w-full relative aspect-[3/4] md:aspect-[4/2] md:rounded-sm overflow-hidden mb-4 md:mb-6 shadow-sm bg-gray-50">
                <Image
                  src={proto.imgSrc}
                  alt={proto.alt}
                  fill
                  className="object-cover group-hover:scale-102 transition-transform duration-300"
                  draggable={false}
                />
              </div>
              <h4 className="text-xs md:text-xl font-bold text-gray-950 tracking-wide">
                {proto.title} <span className="font-normal text-gray-900">— {proto.subtitle}</span>
              </h4>
              <p className="text-sm md:text-base text-gray-800 font-light mt-0.5 leading-tight">
                
              </p>
            </div>
          ))}
        </div>

        {/* 5. FOOTER SUMMARY STATEMENT */}
        <div className="max-w-5xl text-center md:border-t border-gray-100  md:pt-8 px-2">
          <p className="text-sm md:text-2xl text-gray-900 leading-relaxed font-light">
            Chaque protocole est conçu pour agir précisément sur les besoins identifiés, <br className="hidden md:inline" /> tout en respectant la physiologie naturelle de la peau.
          </p>
        </div>

      </div>
    </section>
  );
}