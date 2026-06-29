import React from 'react';

export default function TechActionsEngagementSection() {
  return (
    <section className="w-full bg-white font-montserrat antialiased md:py-16 px-4 sm:px-6 text-[#111111] pb-50 md:pb-80">
      <div className="max-w-[95%] mx-auto space-y-2 md:space-y-16">
        
        {/* --- SECTION 1: LES ACTIONS DE LA TECHNOLOGIE --- */}
        <div className="text-center">
          <h2 className="text-xs sm:text-xl md:text-4xl font-bold tracking-wide uppercase mb-3 max-w-7xl mx-auto">
            LES ACTIONS DE LA TECHNOLOGIE MICROBIOME-<span className="text-[#E52321]">TECH™</span>
          </h2>
          <p className="text-gray-700 text-[11px] sm:text-[22px] font-normal mb-8 max-w-5xl mx-auto">
            Grâce à cette approche avancée, <span className="font-semibold">les soins Galby Dermatech</span> :
          </p>

          {/* 3-Card Row Layout */}
          {/* MOBILE: 2 cols with card 3 spanning both (matches reference); gap tightened, width cap loosened. Desktop (md+) untouched. */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6 items-stretch mb-3 md:mb-8 max-w-full md:max-w-[85%] mx-auto">
            {/* Card 1: Renforcent */}
            <div className="bg-[#FFF4F4] rounded-xl p-3 md:p-8 flex flex-col justify-center items-center text-center min-h-14 md:min-h-[120px]">
              <p className="text-gray-800 text-[11px] sm:text-[24px] leading-relaxed ">
                <span className="font-bold text-gray-900">Renforcent</span> la <br className='max-md:hidden'/> barrière cutanée
              </p>
            </div>

            {/* Card 2: Réduisent */}
            <div className="bg-[#FFF4F4] rounded-xl p-3 md:p-8 flex flex-col justify-center items-center text-center min-h-14 md:min-h-[120px]">
              <p className="text-gray-800 text-[11px] sm:text-[24px] leading-relaxed ">
                <span className="font-bold text-gray-900">Réduisent</span> les inflammations <br className='max-md:hidden' /> liées au stress et à la pollution
              </p>
            </div>

            {/* Card 3: Réparent */}
            <div className=" col-span-2 md:col-span-1  bg-[#FFF4F4] rounded-xl p-3 md:p-8 flex flex-col justify-center items-center text-center mx-15 min-h-14 md:min-h-[120px]">
              <p className="text-gray-800 text-[11px] sm:text-[24px] leading-relaxed ">
                <span className="font-bold text-gray-900">Réparent</span> les déséquilibres <br className='max-md:hidden'/> responsables d’imperfections, de sensibilité et de fatigue cutanée
              </p>
            </div>
          </div>

          <p className="text-gray-900 text-[11px] sm:text-[22px] font-light  max-w-7xl mx-auto">
            Cette technologie agit en profondeur pour aider la peau à retrouver son équilibre naturel.
          </p>
        </div>

        {/* --- SECTION 2: POURQUOI CETTE SYNERGIE FAIT LA DIFFÉRENCE --- */}
        <div className="text-center max-w-7xl mx-auto md:pt-4">
          <h3 className="text-sm sm:text-xl md:text-[26px] font-bold tracking-wide uppercase text-black mb-2">
            POURQUOI CETTE SYNERGIE FAIT LA DIFFÉRENCE
          </h3>
          <div className="text-gray-800 text-[11px] sm:text-[22px] leading-relaxed space-y-4  mx-auto">
            <p>
              Contrairement aux soins classiques qui traitent un seul symptôme, la Synergie Dermatech agit simultanément sur plusieurs mécanismes biologiques de la peau.
            </p>
            <p className="text-gray-700">
              <span className="font-bold text-gray-900">Résultat :</span> des soins plus intelligents, plus performants et plus respectueux.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: NOTRE ENGAGEMENT --- */}
        <div className="text-center max-w-7xl mx-auto pt-2">
          <h3 className="text-sm sm:text-xl md:text-[26px] font-bold tracking-wide uppercase text-black mb-4">
            NOTRE ENGAGEMENT
          </h3>
          <div className="text-gray-800 text-[11px] sm:text-[22px] leading-relaxed space-y-1  mx-auto">
            <p className="font-light text-gray-700">
              Nous ne formulons jamais pour impressionner.
            </p>
            <p className="font-light text-gray-700">
              Nous formulons pour répondre — précisément — à ce dont chaque peau a réellement besoin.
            </p>
            <p className="font-bold text-gray-900 pt-2 text-[11px] sm:text-[22px]">
              Galby Dermatech, c’est la science qui agit en harmonie avec la peau.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}