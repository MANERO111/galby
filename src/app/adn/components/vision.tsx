import React from 'react';
import Image from 'next/image';

export default function VisionValuesSection() {
  return (
    <section className="w-full bg-[#fcfcfc] py-16 md:py-24 text-[#1a1a1a] space-y-24 md:space-y-32 font-montserrat pb-50">
      
      {/* 1. NOTRE VISION SECTION (Text Left, Image Right) */}
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
        {/* Left Column: Text Content */}
        <div className="flex flex-col justify-center space-y-6 text-gray-800 order-2 md:order-1 text-center md:text-justify">
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-black mb-4">
            Notre vision
          </h3>

          <p className="text-md md:text-base leading-relaxed font-light">
            Créer la dermocosmétique juste — celle qui place l'équilibre biologique de la peau au centre de la performance.
          </p>

          <p className="text-md md:text-base leading-relaxed italic font-semibold text-gray-800">
            Nous aspirons à devenir une référence internationale en innovation cutanée, portée par l'exigence scientifique, l'expertise suisse et une approche profondément respectueuse de la peau.
          </p>

          <p className="text-sm md:text-base leading-relaxed font-light text-gray-800">
            Notre vision dépasse la beauté visible : elle vise une peau saine, équilibrée et durablement confiante.
          </p>
        </div>

        {/* Right Column: Image (Close-up Eye) */}
        <div className="relative w-full aspect-[4/3] md:aspect-[4/4] bg-gray-100 overflow-hidden shadow-sm order-1 md:order-2">
          <Image
            src="/img/vision.jpg" // Replace with your actual path
            alt="Close up of a human eye reflecting the brand name"
            fill
            className="object-cover"
            sizes="(max-w-768px) 100vw, 50vw"
          />
        </div>
      </div>


      {/* 2. NOS VALEURS SECTION (Graphic Left, Numbered List Right) */}
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center text-center md:text-justify ">
        {/* Left Column: Product Showcase Graphic */}
        <div className="relative w-full aspect-[3/3] md:aspect-[3/4] bg-white overflow-hidden rounded-sm flex items-center justify-center p-4">
          <Image
            src="/img/valeur.png" // Replace with your actual path (the one with lab flasks & flags)
            alt="Galby Swiss skincare product range with medical flasks"
            fill
            className="object-contain p-2"
            sizes="(max-w-768px) 100vw, 50vw"
          />
        </div>

        {/* Right Column: List Content */}
        <div className="flex flex-col justify-center space-y-6">
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-black mb-4">
            Nos valeurs
          </h3>

          <div className="space-y-6 text-sm md:text-lg text-gray-900 font-light">
            {/* Value 1 */}
            <div>
              <h4 className="font-semibold text-black mb-1">
                1 — Science & efficacité
              </h4>
              <p className="leading-relaxed">
                Des formules développées et validées pour garantir des résultats visibles, mesurables et fiables.
              </p>
            </div>

            {/* Value 2 */}
            <div>
              <h4 className="font-semibold text-black mb-1">
                2 — Expertise suisse
              </h4>
              <p className="leading-relaxed">
                Un savoir-faire fondé sur la précision, l'innovation et les standards dermatologiques les plus exigeants.
              </p>
            </div>

            {/* Value 3 */}
            <div>
              <h4 className="font-semibold text-black mb-1">
                3 — Sécurité & haute tolérance
              </h4>
              <p className="leading-relaxed">
                Des soins conçus pour respecter les peaux sensibles et préserver l'équilibre du microbiote cutané.
              </p>
            </div>

            {/* Value 4 */}
            <div>
              <h4 className="font-semibold text-black mb-1">
                4 — Authenticité & amour de soi
              </h4>
              <p className="leading-relaxed">
                Une vision sincère de la beauté, basée sur le respect de la peau et la bienveillance envers soi-même.
              </p>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}