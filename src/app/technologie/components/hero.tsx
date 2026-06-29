import React from 'react';
import Image from 'next/image';

export default function MicrobiomeTechSection() {
  return (
    <div className="w-full font-montserrat antialiased text-gray-800 bg-white">
      
      {/* 1. BREADCRUMBS */}
      <div className="max-w-[95%] max-md:hidden mx-auto px-18 py-12 flex items-center gap-2 text-xs uppercase tracking-wider text-gray-700 font-medium">
        <span className="hover:text-gray-700 cursor-pointer underline decoration-gray-300 underline-offset-4">
          MICROBIOME-TECH
        </span>
        <span className="text-gray-300 text-[10px]">&gt;</span>
        <span className="text-gray-500 font-semibold">
          LA TECHNOLOGIE DE MICROBIOME
        </span>
      </div>

      {/* 2. HERO BANNER WITH RIGHT-CENTERED TEXT */}
      <section className="max-w-[94%] mx-auto px-0 md:px-6 mb-4 md:mb-12">
        <div className="relative w-full h-[180px] sm:h-[360px] md:h-[430px] rounded-2xl overflow-hidden bg-[#E2E2E4]">
          
          {/* Background Image (Woman with magnifying glass graphic) */}
          <Image 
            src="/img/technologie_hero.png" // Replace with your PNG file path
            alt="La technologie Microbiome Suisse"
            fill
            className="object-cover object-left md:object-center"
            priority
          />

          {/* Right-Center Content Layout container */}
          <div className="absolute inset-0 flex items-center justify-end px-4 sm:px-12 md:px-20 lg:px-24 bg-gradient-to-l from-white/20 via-transparent to-transparent max-md:from-transparent max-md:px-3">
            <div className="w-full max-w-[190px] md:max-w-3xl text-left space-y-1 md:space-y-3 mr-2 sm:mr-0">
              <h1 className="text-[11px] sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#D9231D] tracking-tight leading-tight">
                La technologie Microbiome Suisse
              </h1>
              <p className="text-[7px] sm:text-base md:text-2xl lg:text-3xl text-gray-800 font-normal leading-tight md:leading-snug">
                La science du microbiome au service de <br className="hidden sm:inline" />l’équilibre cutané
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TRANSITION STATEMENT */}
      <section className="max-w-7xl mx-auto px-6 text-center mb-2 md:mb-10">
        <p className="text-[9px] sm:text-base md:text-xl text-gray-800 font-medium max-w-5xl mx-auto leading-relaxed">
          Tout comme l’intestin possède son microbiote, la peau abrite elle aussi un microbiome :
        </p>
      </section>

      {/* 4. SIDE-BY-SIDE PINK CARDS */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 mb-6">
        <div className="grid grid-cols-2  gap-4  md:gap-6 max-w-6xl mx-auto">
          
          {/* Left Card */}
          <div className="bg-[#fcf0f0] rounded-sm p-5 sm:p-10 flex items-center justify-center text-center shadow-sm min-h-[90px] md:min-h-[140px]">
            <p className="text-[9px] sm:text-xl text-gray-700 leading-relaxed md:leading-relaxed">
              Un écosystème vivant composé de <span className="font-bold text-gray-900">millions de micro-organismes bénéfiques</span> (bactéries, champignons, enzymes).
            </p>
          </div>

          {/* Right Card */}
          <div className="bg-[#fcf0f0] rounded-sm p-5 sm:p-10 flex items-center justify-center text-center shadow-sm min-h-[90px] md:min-h-[140px]">
            <p className="text-[9px] sm:text-xl text-gray-700 leading-relaxed md:leading-relaxed">
              Invisible mais essentiel, il <span className="font-bold text-gray-900">protège, équilibre et régénère</span> la peau au quotidien.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}