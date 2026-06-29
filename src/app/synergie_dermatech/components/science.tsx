import React from 'react';

export default function ScientificSynergy() {
  const dimensions = [
    {
      id: 1,
      title: "Actifs dermatologiques ciblés",
      description: "Des ingrédients puissants sélectionnés pour agir précisément sur les besoins réels de chaque type de peau : hydratation, imperfections, sensibilité, taches ou déséquilibres cutanés.",
      hasBg: true,
    },
    {
      id: 2,
      title: "Technologie Microbiome-Tech",
      description: "Une approche scientifique qui soutient l'écosystème naturel de la peau et l'aide à se défendre, se réparer et se réguler elle-même.",
      hasBg: false,
    },
    {
      id: 3,
      title: "Prébiotiques",
      description: "Ils nourrissent les bonnes bactéries cutanées afin de maintenir un microbiote équilibré — essentiel pour une peau saine et résistante.",
      hasBg: false,
    },
    {
      id: 4,
      title: "Postbiotiques",
      description: "Ils renforcent les fonctions protectrices naturelles, améliorent la tolérance cutanée et soutiennent la barrière de défense.",
      hasBg: true,
    },
  ];

  return (
    <section className="w-full max-w-7xl mx-auto px-4 md:py-12 bg-white font-montserrat text-gray-900 selection:bg-rose-100 pb-30 md:pb-50">
      {/* Section Header */}
      <h2 className="text-center font-bold text-xs sm:text-lg md:text-2xl mb-8 sm:mb-12 text-neutral-800 tracking-wide">
        Une synergie scientifique en 4 dimensions
      </h2>

      {/* 2x2 Rigid Grid */}
      <div className="grid grid-cols-2 gap-0 border border-transparent">
        {dimensions.map((item) => (
          <div
            key={item.id}
            className={`flex flex-col justify-center items-center text-center p-4 sm:p-8 md:p-12 min-h-[180px] sm:min-h-[240px] transition-colors duration-300 ${
              item.hasBg ? 'bg-[#FAF0F0]' : 'bg-transparent'
            }`}
          >
            {/* Title */}
            <h3 className="font-bold text-[10px] sm:text-sm md:text-xl mb-2 sm:md:mb-3 text-neutral-800">
              {item.id} — {item.title}
            </h3>
            
            {/* Description */}
            <p className="text-[9px] sm:text-xs md:text-lg leading-relaxed text-neutral-600 max-w-md">
              {item.description}
            </p>
          </div>
        ))}
      </div>
             {/* --- SECTION 2: POURQUOI CETTE SYNERGIE FAIT LA DIFFÉRENCE --- */}
        <div className="text-center max-w-7xl mx-auto md:pt-4 pb-8">
          <h3 className="text-xs sm:text-xl md:text-[24px] font-bold tracking-wide  text-black mb-2">
            Pourquoi cette synergie fait la différence
          </h3>
          <div className="text-gray-900 text-[10px] sm:text-[20px] leading-relaxed md:space-y-4 space-y-2  mx-auto">
            <p>
              Contrairement aux soins classiques qui traitent un seul symptôme, la Synergie Dermatech agit simultanément sur plusieurs mécanismes biologiques de la peau.
            </p>
            <p className="text-gray-700">
              <span className="font-bold text-gray-900">Résultat :</span> des soins plus intelligents, plus performants et plus respectueux.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: NOTRE ENGAGEMENT --- */}
        <div className="text-center max-w-7xl mx-auto  pt-2">
          <h3 className="text-sm sm:text-xl md:text-[22px] font-bold tracking-wide  text-black md:mb-4 mb-2">
            Notre engagement
          </h3>
          <div className="text-gray-800 text-[11px] sm:text-[22px] leading-relaxed space-y-1  mx-auto">
            <p className="font-light text-gray-700">
              Nous ne formulons jamais pour impressionner.
            </p>
            <p className="font-light text-gray-700">
              Nous formulons pour répondre — précisément — à ce dont chaque peau a réellement besoin.
            </p>
            <p className="font-bold text-gray-900 md:pt-2 text-[11px] sm:text-[22px]">
              Galby Dermatech, c’est la science qui agit en harmonie avec la peau.
            </p>
          </div>
        </div>
    </section>
  );
}