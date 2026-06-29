import React from 'react';
import Image from 'next/image';

export default function MicrobiomeTechDetailsSection() {
  return (
    <section className="w-full bg-white  md:py-16 text-[#1a1a1a] font-montserrat ">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center pb-45 md:pb-40">
        
        {/* 1. TOP BRANDING SECTION (Split layout) */}
        <div className="w-full max-w-7xl grid grid-cols-2  gap-6  md:gap-8 items-center mb-8 md:mb-12">
          {/* Left Text Block */}
          <div className="space-y-1 md:space-y-4 text-left">
            <p className="text-xs sm:text-sm md:text-xl text-gray-700 font-medium">
              Les laboratoires partenaires de Galby Dermatech ont mis au point une technologie exclusive :
            </p>
            
            <h1 className="text-xl sm:text-3xl md:text-6xl font-extrabold tracking-tight text-gray-900">
              Microbiome-<span className="text-[#D9231D]">Tech</span>™
            </h1>

            {/* Swiss Flag Indicator Group */}
            <div className="flex items-start gap-2 pt-1">
              <div className="relative w-5 h-5 md:w-12 md:h-7 flex-shrink-0 bg-[#D9231D] flex items-center justify-center text-white font-bold text-xs md:text-lg select-none rounded-[2px] md:rounded-none mt-0.5 md:mt-0">
                +
              </div>
              <p className="text-[9px] sm:text-xs md:text-xl text-gray-900 leading-snug">
                <span className="font-bold text-gray-900">Développée en Suisse</span>, une innovation <br className="max-md:hidden" /> brevetée en biotechnologie cutanée.
              </p>
            </div>
          </div>

          {/* Right Tech Image Graphic */}
          <div className="relative w-full h-[150px] sm:h-[180px] md:h-[300px] rounded-xl md:rounded-2xl overflow-hidden shadow-sm order-last">
            <Image
              src="/img/micro_tech.png" // Replace with your dark blue cellular image asset
              alt="Microbiome-Tech Cellular Biology"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* 2. TRANSITION STATEMENT */}
        <p className="text-center text-xs sm:text-sm md:text-2xl text-gray-900 max-w-5xl mx-auto mb-8 md:mb-14 leading-relaxed md:leading-normal">
          Cette technologie agit en rééquilibrant le microbiome de la peau grâce à des <br className="hidden md:inline" /> actifs concentrés et des formules intelligentes qui :
        </p>

        {/* 3. THE 3 OVERLAPPING HEART CARDS CONTAINER */}
        <div className="w-full max-w-5xl flex flex-wrap justify-center items-center gap-y-4 -space-x-4 md:space-x-0 md:grid md:grid-cols-3 md:gap-y-6 md:gap-x-0 px-2 md:px-6">
          
          {/* Card 1 */}
          <div className="relative w-[150px] sm:w-[220px] md:w-auto aspect-[1.1] flex items-center justify-center md:-ml-6 lg:-ml-10">
            <Image 
              src="/img/Vector7.png" 
              alt="Heart background" 
              fill 
              className="object-contain" 
            />
            <div className="relative z-10 text-center px-4 md:px-6 text-[9px] sm:text-xs md:text-lg text-gray-800 leading-normal max-w-[125px] sm:max-w-[180px] md:max-w-[280px] pb-4 sm:pb-8 md:pb-0 md:mb-14">
              Renforcent la barrière cutanée
            </div>
          </div>

          {/* Card 2 */}
          <div className="relative w-[150px] sm:w-[220px] md:w-auto aspect-[1.1] flex items-center justify-center md:-ml-6 lg:-ml-10">
            <Image 
              src="/img/Vector7.png" 
              alt="Heart background" 
              fill 
              className="object-contain" 
            />
            <div className="relative z-10 text-center px-4 md:px-6 text-[9px] sm:text-xs md:text-lg text-gray-800 leading-normal max-w-[125px] sm:max-w-[180px] md:max-w-[280px] pb-4 sm:pb-8 md:pb-0 md:mb-14">
              Réduisent les inflammations liées au stress et à la pollution
            </div>
          </div>

          {/* Card 3 */}
          <div className="relative w-[150px] sm:w-[220px] md:w-auto aspect-[1.1] flex items-center justify-center md:-ml-6 lg:-ml-10">
            <Image 
              src="/img/Vector7.png" 
              alt="Heart background" 
              fill 
              className="object-contain" 
            />
            <div className="relative z-10 text-center px-3 md:px-5 text-[9px] sm:text-xs md:text-lg text-gray-800 leading-normal max-w-[125px] sm:max-w-[180px] md:max-w-[280px] pb-4 sm:pb-8 md:pb-0 md:mb-14">
              Réparent les déséquilibres responsables de s imperfections, sensibilités et signes de fatigue.
            </div>
          </div>

        </div>

        {/* 4. FOOTER DESCRIPTION */}
        <p className="text-center text-[11px] sm:text-sm md:text-xl text-gray-900 max-w-4xl mx-auto mt-8 md:mt-12 leading-relaxed md:leading-normal px-2 md:px-0">
          Une technologie douce mais puissante, pensée pour réconcilier la peau avec elle-même et offrir des résultats visibles sans jamais agresser.
        </p>

        {/* 5. BOTTOM BOLD STATEMENT */}
        <div className="mt-2 md:mt-16 max-w-6xl px-4 text-center md:border-t border-gray-100  md:pt-8 w-full">
          <h3 className="text-xs sm:text-sm md:text-4xl font-semibold tracking-tight text-gray-900 leading-relaxed">
            Galby Dermatech <span className="font-light">— La précision suisse, au service <br className="hidden md:inline" /> du microbiome marocain.</span> 
          </h3>
        </div>

      </div>
    </section>
  );
}