import React from 'react';

export default function BrandPillarsSection() {
  return (
    <section className="w-full bg-white font-montserrat antialiased py-3  md:py-16 px-4 sm:px-6 text-[#111111] pb-50 ">
      <div className="max-w-6xl mx-auto">
        
        {/* 3x2 Grid Configuration */}
        <div className="grid grid-cols-3  border-collapse">
          
          {/* Row 1 - Card 1: Qualité & expertise (Pink background) */}
          <div className="bg-[#FFF4F4] md:p-12 flex flex-col justify-center items-center text-center min-h-[80px] md:min-h-[220px]">
            <h3 className="font-bold text-[9px] md:text-[18px] mb-3 text-gray-900">
              Qualité & expertise
            </h3>
            <p className="text-gray-900 text-[7px] md:text-[16px] leading-relaxed w-full px-2 md:px-0 md:max-w-[260px]">
              Des formules qui respectent l’équilibre naturel de la peau.
            </p>
          </div>

          {/* Row 1 - Card 2: Central Heading Title (White background) */}
          <div className="bg-white md:p-12 flex flex-col justify-center items-center text-center min-h-[80px] md:min-h-[220px]">
            <h2 className="font-bold text-[11px] md:text-[22px] tracking-wide leading-snug max-w-[240px] md:mb-4 text-gray-900">
              LES PILIERS DE LA QUALITÉ SUISSE :
            </h2>
            {/* Custom Swiss Flag Indicator */}
            <div className="w-6 h-4 md:w-10 md:h-7 bg-[#E52321] relative flex items-center justify-center shadow-sm">
              <div className="bg-white absolute md:w-5 md:h-1.5 w-3 h-1"></div>
              <div className="bg-white absolute md:w-1.5 md:h-4.5 w-1 h-3"></div>
            </div>
          </div>

          {/* Row 1 - Card 3: Ingrédients de haute qualité (Pink background) */}
          <div className="bg-[#FFF4F4] md:p-12 flex flex-col justify-center items-center text-center min-h-[80px] md:min-h-[220px]">
            <h3 className="font-bold text-[9px] md:text-[18px] mb-3 text-gray-900">
              Ingrédients de haute qualité
            </h3>
            <p className="text-gray-900 text-[7px] md:text-[16px] leading-relaxed w-full px-2 md:px-0 md:max-w-[260px]">
              Sélectionnés pour leur efficacité et leur tolérance.
            </p>
          </div>

          {/* Row 2 - Card 4: Réputation & confiance (White background) */}
          <div className="bg-white md:p-12 flex flex-col justify-center items-center text-center min-h-[80px] md:min-h-[220px] order-3 md:order-none">
            <h3 className="font-bold text-[9px] md:text-[18px] mb-3 text-gray-900">
              Réputation & confiance
            </h3>
            <p className="text-gray-900 text-[7px] md:text-[16px] leading-relaxed w-full px-2 md:px-0 md:max-w-[260px]">
              Des standards reconnus mondialement dans le domaine pharmaceutique et cosmétique.
            </p>
          </div>

          {/* Row 2 - Card 5: Contrôle qualité strict (Pink background) */}
          <div className="bg-[#FFF4F4] md:p-12 flex flex-col justify-center items-center text-center min-h-[80px] md:min-h-[220px] order-4 md:order-none">
            <h3 className="font-bold text-[9px] md:text-[18px] mb-3 text-gray-900">
              Controle qualité strict
            </h3>
            <p className="text-gray-900 text-[7px] md:text-[16px] leading-relaxed w-full px-2 md:px-0 md:max-w-[260px]">
              Chaque lot est testé selon des protocoles dermatologiques rigoureux.
            </p>
          </div>

          {/* Row 2 - Card 6: Durabilité & environnement (White background) */}
          <div className="bg-white md:p-12 flex flex-col justify-center items-center text-center min-h-[80px] md:min-h-[220px] order-5 md:order-none">
            <h3 className="font-bold text-[9px] md:text-[18px] mb-3 text-gray-900">
              Durabilité & environnement
            </h3>
            <p className="text-gray-900 text-[7px] md:text-[16px] leading-relaxed w-full px-2 md:px-0 md:max-w-[260px]">
              Une production responsable, respectueuse des ressources et de la planète.
            </p>
          </div>

        </div>

        {/* Bottom Tagline Statement */}
        <div className="mt-6 md:mt-24 text-center px-4">
          <p className="font-bold text-[12px] sm:text-[16px] md:text-[17px] text-gray-900 mb-2">
            Ce savoir-faire exigeant explique le positionnement qualité/prix unique de Galby Dermatech :
          </p>
          <p className="text-[12px] sm:text-[16px] md:text-[18px] font-normal tracking-[0.18em] text-gray-800 uppercase">
            Une efficacité suisse, à la portée de tous.
          </p>
        </div>

      </div>
    </section>
  );
}