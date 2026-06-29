import React from 'react';
import Image from 'next/image';

export default function SynergyCardsSection() {
  return (
    <section className="w-full bg-white  md:pb-12 text-[#1a1a1a]">
      <div className="max-w-6xl mx-auto px-4 flex flex-col items-center font-montserrat">
        
        {/* 1. Top Title & Logo Asset Box */}
        <div className="relative w-full max-w-[700px] aspect-[700/130] mb-2 md:mb-8">
          <Image
            src="/img/synergie_logo.png" // Replace with your combined title/heart logo PNG
            alt="La Synergie Dermatech Logo"
            fill
            draggable={false}
            className="object-contain"
            priority
          />
        </div>

        {/* 2. Subtitle */}
        <p className="text-center text-xs sm:text-sm md:text-xl text-gray-900 tracking-wide font-light mb-8 md:mb-16 max-w-xs sm:max-w-none">
          Une approche dermocosmétique avancée qui associe :
        </p>

        {/* 3. The 4 Overlapping Heart Cards Container */}
        {/* Uses flex-row wrap with small negative margins on mobile to recreate the overlapping appearance from image_f2b6ac.png */}
        <div className="w-full max-w-6xl flex flex-wrap justify-center items-center gap-y-4 -space-x-4 md:space-x-0 md:grid md:grid-cols-4 md:gap-y-12 md:gap-x-0 px-2 md:px-0">
          
          {/* Card 1 */}
          <div className="relative w-[120px] sm:w-[220px] md:w-auto aspect-[1.1] flex items-center justify-center md:-ml-8 lg:-ml-12">
            <Image 
              src="/img/Vector7.png" // Replace with your single heart asset
              alt="Heart background" fill className="object-contain" 
            />
            <div className="relative z-10 text-center px-4 md:px-6 text-[8px] sm:text-sm md:text-lg text-gray-900 leading-normal sm:leading-relaxed max-w-[130px] sm:max-w-[180px] md:max-w-[260px] pb-6 sm:pb-12 md:pb-0 md:mb-20">
              Des actifs dermatologiques puissants et ciblés
            </div>
          </div>

          {/* Card 2 */}
          <div className="relative w-[120px] sm:w-[220px] md:w-auto aspect-[1.1] flex items-center justify-center md:-ml-8 lg:-ml-12">
            <Image 
              src="/img/Vector7.png" 
              alt="Heart background" fill className="object-contain" 
            />
            <div className="relative z-10 text-center px-4 md:px-6 text-[8px] sm:text-sm md:text-lg text-gray-900 leading-normal sm:leading-relaxed max-w-[130px] sm:max-w-[180px] md:max-w-[260px] pb-6 sm:pb-12 md:pb-0 md:mb-20">
              La technologie Microbiome-Tech
            </div>
          </div>

          {/* Card 3 */}
          <div className="relative w-[120px] sm:w-[220px] md:w-auto aspect-[1.1] flex items-center justify-center md:-ml-8 lg:-ml-12">
            <Image 
              src="/img/Vector7.png" 
              alt="Heart background" fill className="object-contain" 
            />
            <div className="relative z-10 text-center px-4 md:px-6 text-[8px] sm:text-sm md:text-lg text-gray-900 leading-normal sm:leading-relaxed max-w-[130px] sm:max-w-[180px] md:max-w-[260px] pb-6 sm:pb-12 md:pb-0 md:mb-20">
              Des prébiotiques nourrissant les bonnes bactéries cutanées
            </div>
          </div>

          {/* Card 4 */}
          <div className="relative w-[120px] sm:w-[220px] md:w-auto aspect-[1.1] flex items-center justify-center md:-ml-8 lg:-ml-12">
            <Image 
              src="/img/Vector7.png" 
              alt="Heart background" fill className="object-contain" 
            />
            <div className="relative z-10 text-center px-4 md:px-6 text-[8px] sm:text-sm md:text-lg text-gray-900 leading-normal sm:leading-relaxed max-w-[130px] sm:max-w-[180px] md:max-w-[260px] pb-6 sm:pb-12 md:pb-0 md:mb-20">
              Des postbiotiques renforçant les mécanismes naturels de défense
            </div>
          </div>

        </div>

        {/* 4. Bottom Bold Summary Statement */}
        <div className="mt-10 md:mt-24 max-w-6xl px-2 md:px-4 text-center">
          <h3 className="text-[11px] sm:text-sm md:text-xl font-bold tracking-[0.12em] md:tracking-[0.18em] uppercase text-black leading-relaxed md:leading-loose">
            Cette synergie agit en profondeur pour soutenir l'intelligence <br className="hidden md:inline" />
            biologique de la peau, plutôt que de la contraindre.
          </h3>
        </div>

      </div>
    </section>
  );
}