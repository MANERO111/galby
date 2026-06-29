import React from 'react';

export default function EngagementSection() {
  return (
    <section className="w-full bg-white py-16 md:py-24 pb-40 text-[#1a1a1a] font-montserrat">
      {/* Container with optimized mobile padding matching image_f31fcc.png */}
      <div className="w-full mx-auto px-4 md:px-16">
        
        {/* 1. TOP CARDS: The Three Pillars */}
        <div className="grid max-w-7xl mx-auto grid-cols-1 md:grid-cols-3 gap-6 mb-16 md:mb-20">
          
          {/* Card 1: La Science */}
          <div className="bg-[#fcf0f0] rounded-lg p-6 md:p-8 flex flex-col justify-between min-h-[auto] md:min-h-[380px] text-left md:text-justify">
            <div className="space-y-4">
              <h4 className="font-bold text-sm md:text-xl uppercase tracking-wider text-black">
                1 — LA SCIENCE
              </h4>
              <p className="text-xs md:text-lg text-gray-900 leading-relaxed font-light">
                Nous nous appuyons sur les dernières avancées en dermoscience et sur la compréhension du microbiote cutané pour concevoir des formules capables d'agir avec précision, efficacité et tolérance.
              </p>
              <p className="text-xs md:text-lg text-gray-900 leading-relaxed font-light">
                Chaque ingrédient est sélectionné pour sa performance réelle, sa compatibilité cutanée et sa capacité à agir en harmonie avec l'écosystème naturel de la peau.
              </p>
              <p className="font-bold text-xs md:text-lg text-black mt-6 pt-2 md:pt-4">
                Notre principe scientifique : traiter la cause, pas seulement le symptôme.
              </p>              
            </div>
          </div>

          {/* Card 2: L'Innovation */}
          <div className="bg-[#fcf0f0] rounded-lg p-6 md:p-8 flex flex-col justify-between min-h-[auto] md:min-h-[380px] text-left md:text-justify">
            <div className="space-y-4">
              <h4 className="font-bold text-sm md:text-xl uppercase tracking-wider text-black">
                2 — L'INNOVATION
              </h4>
              <p className="text-xs md:text-lg text-gray-900 leading-relaxed font-light">
                L'innovation Galby Dermatech n'est jamais agressive, jamais excessive. Elle est intelligente, mesurée et ciblée. Nous développons des soins où la technologie agit avec douceur mais précision, afin d'obtenir des résultats visibles sans compromettre l'équilibre cutané.
              </p>
              <p className="font-bold text-xs md:text-lg text-black mt-6 pt-2 md:pt-4">
                Innover pour améliorer la peau — jamais pour la brusquer.
              </p>
            </div>
          </div>

          {/* Card 3: Le Bien-Être */}
          <div className="bg-[#fcf0f0] rounded-lg p-6 md:p-8 flex flex-col justify-between min-h-[auto] md:min-h-[380px] text-left md:text-justify">
            <div className="space-y-4">
              <h4 className="font-bold text-sm md:text-xl uppercase tracking-wider text-black">
                3 — LE BIEN-ÊTRE
              </h4>
              <p className="text-xs md:text-lg text-gray-900 leading-relaxed font-light">
                Nous croyons qu'une peau équilibrée est une peau confiante. <br />
                Nos formules respectent la barrière cutanée, préservent l'hydratation naturelle et soutiennent les mécanismes d'autodéfense de la peau.
              </p>
              <p className="text-xs md:text-lg text-gray-900 leading-relaxed font-light">
                Parce que le véritable soin ne se voit pas seulement — il se ressent.
              </p>
              <p className="font-bold text-xs md:text-lg text-black mt-6 pt-2 md:pt-4">
                Respecter la peau, c'est révéler son éclat naturel.
              </p>              
            </div>
          </div>

        </div>

        {/* 2. MIDDLE HEADERS: Engagement Titles */}
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-12 md:space-y-3">
          <h2 className="text-xl md:text-3xl lg:text-4xl font-bold md:font-semibold uppercase md:normal-case tracking-wide md:tracking-tight text-black">
            Notre engagement fondamental
          </h2>
          <p className="text-xs md:text-lg text-gray-900 font-light tracking-wide px-2 md:px-0">
            La philosophie Galby Dermatech se résume en un principe universel :
          </p>
        </div>

        {/* 3. BOTTOM BANNER: Universal Principle Box */}
        <div className="w-full mx-auto bg-[#fcf0f0] rounded-lg p-6 md:p-12 text-center mb-12 md:mb-26 shadow-sm">
          <h3 className="text-xs md:text-xl lg:text-3xl font-semibold tracking-[0.15em] md:tracking-[0.25em] uppercase text-black mb-4 leading-relaxed">
            SOIGNER. NOURRIR. ÉQUILIBRER. PROTÉGER.
          </h3>
          <p className="text-[11px] md:text-xl text-gray-900 leading-relaxed font-light max-w-6xl mx-auto">
            Quatre actions essentielles qui traduisent notre mission : offrir à chaque peau des solutions efficaces, intelligentes et respectueuses, conçues pour les besoins réels des peaux modernes exposées aux stress environnementaux et biologiques.
          </p>
        </div>

      </div>
    </section>
  );
}