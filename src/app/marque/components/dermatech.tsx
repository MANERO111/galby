import React from 'react';
import Image from 'next/image';

export default function HistorySection() {
  return (
    <div className="w-full bg-white text-black font-montserrat">

      {/* ==========================================
          SECTION 1: TITLE & HEADER INTRO
         ========================================== */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-12 md:pt-24 md:pb-16 md:px-12 text-center md:text-left">
        <span className="text-xl md:text-4xl font-light text-gray-800 tracking-wide block mb-2  ">
          Galby Dermatech –
        </span>
        <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-wide  text-black mb-2 ">
          L’HISTOIRE D’UN RÊVE
        </h2>
        <div className="max-w-6xl space-y-2 text-md md:text-xl text-gray-900 font-normal ">
          <p>
            Quand une mère se regarde dans le miroir... et qu’une fille décide de changer le destin de milliers de peaux.
          </p>
          <p>
            Une histoire née du cœur, nourrie par la science, guidée par l’amour.
          </p>
        </div>
      </section>

      {/* ==========================================
          SECTION 2: LE SILENCE DU MIROIR
          ========================================== */}
      <section className="relative h-[450px] md:h-[600px] w-full bg-black overflow-hidden">
        {/* Background Image */}
        <Image
          src="/img/marque1.png" // Replace with your image path
          alt="Le silence du miroir"
          fill
          className="object-cover object-right md:object-center"
        />

        {/* Floating Glassmorphism Box */}
        <div className="absolute inset-0 flex items-center justify-center px-4 md:inset-y-0 md:left-0 md:right-auto md:px-16 z-10 w-full md:w-auto">
          <div className="w-full md:max-w-2xl bg-black/40 backdrop-blur-md border border-white/20 p-6 text-center text-white rounded-sm shadow-2xl md:bg-black/30 md:backdrop-blur-md md:border-white/10 md:p-12 md:text-left">
            <h3 className="text-base md:text-xl font-bold uppercase tracking-wider mb-4 md:mb-6">
              Le silence du miroir
            </h3>

            <div className="space-y-3 text-xs md:space-y-4 md:text-[15px] font-light leading-relaxed text-gray-200 md:text-gray-300">
              <p>
                Dans une maison marocaine simple vivait Mardia, la mère de Jihane.
              </p>
              <p>
                Depuis son plus jeune âge, sa peau demandait à être comprise, respectée, soignée — sans jamais trouver de réponse.
              </p>
              <p>
                Les années passent. Les promesses cosmétiques s’enchaînent. Les espoirs se brisent.
              </p>
              <p>
                Un jour, face à son miroir, elle murmure doucement :
              </p>
              <p className="text-sm font-medium italic text-red-500 tracking-wide md:text-xl">
                « Je ne suis plus en paix avec mon visage... je n’ai plus confiance en moi. »
              </p>
              <p>
                Sans le savoir, ces mots venaient de déclencher une révolution.
              </p>
            </div>
          </div>
        </div>
      </section>



      {/* ==========================================
          SECTION 3: LA NAISSANCE D'UNE VOCATION
          ========================================== */}
      <section className="relative h-[450px] md:h-[600px] w-full bg-black overflow-hidden">
        {/* Background Image */}
        <Image
          src="/img/marque2.jpg" // Replace with your image path
          alt="La naissance d'une vocation"
          fill
          className="object-cover object-bottom"
        />

        {/* Floating Glassmorphism Box */}
        <div className="absolute inset-0 flex items-center justify-center px-4 md:inset-y-0 md:right-0 md:left-auto md:px-16 z-10 w-full md:w-auto">
          <div className="w-full md:max-w-2xl bg-black/40 backdrop-blur-md border border-white/20 p-6 text-center text-white rounded-sm shadow-2xl md:bg-black/30 md:backdrop-blur-sm md:border-white/40 md:p-12 md:text-left">
            <h3 className="text-base md:text-2xl font-semibold uppercase tracking-wider mb-4 md:mb-6">
              La naissance d’une vocation
            </h3>

            <div className="space-y-3 text-xs md:space-y-4 md:text-[15px] font-light leading-relaxed text-gray-200 md:text-gray-300">
              <p>
                Ce moment bouleverse Jihane.
              </p>
              <p>
                Elle comprend que ce n’est pas seulement l’histoire de sa mère — mais celle de milliers de personnes qui souffrent en silence, jusqu’à perdre confiance en elles.
              </p>
              <p>
                C’est ce jour-là qu’elle choisit sa voie : la dermocosmétique.
              </p>
              <p className="pt-1 md:pt-2">
                Non pas comme métier.
              </p>
              <p>
                Mais comme mission humaine.
              </p>
            </div>
          </div>
        </div>
      </section>

{/* ==========================================
          SECTION 4: DES ANNEES DE RECHERCHE ET D'ECOUTE
          ========================================== */}
      <section className="relative h-[450px] md:h-[600px] w-full bg-black overflow-hidden">
        {/* Background Image */}
        <Image src="/img/marque3.png" 
          alt="Le silence du miroir"
          fill
          className="object-cover object-right md:object-center"
        />

        {/* Floating Glassmorphism Box */}
        <div className="absolute inset-0 flex items-center justify-center px-4 md:inset-y-0 md:left-0 md:right-auto md:px-16 z-10 w-full md:w-auto">
          <div className="w-full md:max-w-xl bg-black/40 backdrop-blur-md border border-white/20 p-6 text-center text-white rounded-sm shadow-2xl md:bg-black/30 md:backdrop-blur-md md:border-white/50 md:p-12 md:text-left">
            <h3 className="text-base md:text-xl font-bold uppercase tracking-wider mb-4 md:mb-6">
              Des années de recherche et d’écoute
            </h3>

            <div className="space-y-3 text-xs md:space-y-4 md:text-[15px] font-light leading-relaxed text-gray-200 md:text-gray-300">
              <p>
                Au fil des années, au Maroc comme à l’international, Jihane étudie, observe, analyse.
              </p>
              <p>
                Elle découvre que derrière chaque peau se cache une histoire, et derrière chaque problème cutané, une émotion.
              </p>
              <p>
                Elle comprend alors une vérité essentielle :
              </p>
              <p className="font-medium text-white max-md:text-white">
                la peau ne demande pas seulement des soins — elle demande qu’on l’écoute.
              </p>
            </div>
          </div>
        </div>
      </section>



{/* ==========================================
          SECTION 4: LE DÉCLIC
          ========================================== */}
      <section className="relative h-[450px] md:h-[600px] w-full bg-black overflow-hidden">
        {/* Background Image */}
        <Image
          src="/img/marque4.png" // Replace with your image path
          alt="Le silence du miroir"
          fill
          className="object-cover object-right md:object-center"
        />

        {/* Floating Glassmorphism Box */}
        <div className="absolute inset-0 flex items-center justify-center px-4 md:inset-y-0 md:right-0 md:left-auto md:px-16 z-10 w-full md:w-auto font-montserrat">
          <div className="w-full md:max-w-2xl bg-black/40 backdrop-blur-md border border-white/20 p-6 text-center text-white rounded-sm shadow-2xl md:bg-black/30 md:border-white/10 md:p-12 md:text-left">
            <h3 className="text-base md:text-xl font-bold uppercase tracking-wider mb-4 md:mb-6">
              Le Déclic
            </h3>

            <div className="space-y-2 text-xs md:space-y-1 md:text-[14px] font-extralight text-gray-100">
              <p>
                Un jour, à Casablanca, dans une parapharmacie, une femme s’approche d’elle.
              </p>
              <p>
                Sa voix tremble :
              </p>
              <p className="font-semibold text-white italic md:not-italic">
                « J’ai tout essayé… et personne ne m’a comprise. »
              </p>
              <p>
                Ces mots sont les mêmes que ceux de sa mère.
              </p>
              <p>
                À cet instant, tout devient clair.
              </p>
              <p>
                Ce n’est pas une cliente.
              </p>
              <p>
                C’est un miroir.
              </p>
              <p>
                Le déclic.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 5: LA NAISSANCE DE GALBY DERMATOLOGIE
          ========================================== */}
      <section className="relative h-[450px] md:h-[600px] w-full bg-black overflow-hidden">
        {/* Background Image */}
        <Image
          src="/img/marque5.png" // Replace with your image path
          alt="Le silence du miroir"
          fill
          className="object-cover object-right md:object-center"
        />

        {/* Floating Glassmorphism Box */}
        <div className="absolute inset-0 flex items-center justify-center px-4 md:inset-y-0 md:left-0 md:right-auto md:px-16 z-10 w-full md:w-auto">
          <div className="w-full md:max-w-2xl bg-black/40 backdrop-blur-md border border-white/20 p-6 text-center text-white rounded-sm shadow-2xl md:bg-black/20 md:border-white/40 md:p-12 md:text-left">
            <h3 className="text-base md:text-2xl font-semibold uppercase tracking-wider mb-4 md:mb-6">
              La naissance de Galby <br className="hidden md:inline" /> Dermatologie
            </h3>

            <div className="space-y-3 text-xs md:space-y-4 md:text-[15px] font-light leading-relaxed text-gray-100">
              <p>
                C’est ainsi qu’est née Galby :
              </p>
              <p>
                une marque qui écoute pour mieux comprendre.
              </p>
              <p>
                <span className="font-semibold text-white">En 2022</span>, Galby Dermatologie voit le jour avec des formules efficaces, pensées pour répondre réellement aux besoins cutanés.
              </p>
              <p>
                Plus qu’une marque, Galby devient un pont entre science et vécu, entre expertise dermatologique et réalité humaine.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 6: L'ÉVOLUTION SCIENTIFIQUE
          ========================================== */}
      <section className="relative h-[550px] md:h-[650px] w-full bg-black overflow-hidden">
        {/* Background Image */}
        <Image
          src="/img/marque6.png" // Replace with your image path
          alt="Le silence du miroir"
          fill
          className="object-cover object-left md:object-center"
        />

        {/* Floating Glassmorphism Box */}
        <div className="absolute inset-0 flex items-center justify-center px-4 md:inset-y-0 md:right-0 md:left-auto md:px-16 z-10 w-full md:w-auto font-montserrat">
          <div className="w-full md:max-w-3xl bg-black/40 backdrop-blur-md border border-white/20 p-5 text-center text-white rounded-sm shadow-2xl md:bg-black/20 md:border-white/40 md:border-r-white md:p-12 md:text-left">
            {/* Card Header */}
            <h3 className="text-xs md:text-2xl font-medium tracking-wider uppercase border-b border-white/20 pb-2 mb-3 md:pb-3 md:mb-4">
              L’ÉVOLUTION SCIENTIFIQUE : <span className="font-bold block md:inline">GALBY DERMATECH</span>
            </h3>

            {/* Card Body Text */}
            <div className="space-y-2 text-[11px] md:text-[15px] font-light leading-relaxed text-slate-50">
              <p>
                Guidée par l’innovation et la protection de l’équilibre cutané, Galby évolue. <br className="hidden md:inline" /> 
                <span className="font-semibold mt-1 inline-block md:inline">
                  En 2024 ,
                </span>
                &nbsp; Galby Dermatech voit le jour, issue d’une alliance avec des laboratoires suisses et d’une signature unique :
              </p>

              <div className="space-y-0.5 md:space-y-1">
                <h4 className="text-xs md:text-xl font-semibold underline underline-offset-4 decoration-1 mb-0.5 md:mb-1">
                  La Synergie Dermatech
                </h4>
                <p className="text-[10.5px] md:text-sm leading-normal opacity-95">
                  Une alliance intelligente entre Actifs puissants ciblés et technologie Microbiome-Tech, conçue pour agir en profondeur tout en respectant l’écosystème naturel de la peau.
                </p>
              </div>

              <div className="space-y-0.5">
                <h5 className="font-bold text-white text-xs md:text-base">Résultat :</h5>
                <p className="text-[10.5px] md:text-sm leading-normal opacity-95">
                  Des soins qui ne traitent pas seulement les symptômes, mais soutiennent l’intelligence biologique de la peau.
                </p>
              </div>

              <div className="space-y-1 text-[10.5px] md:text-sm">
                <p className="opacity-95">Trois protocoles experts sont alors développés :</p>
                <ul className="list-none md:list-disc md:list-inside inline-flex flex-col items-center md:items-start md:pl-2 space-y-0.5 text-slate-100">
                  <li className="flex items-center md:list-item">
                    <span className="hidden md:inline">• </span>
                    <span className="font-medium text-white">HydraSkin</span> — pour les peaux sèches
                  </li>
                  <li className="flex items-center md:list-item">
                    <span className="hidden md:inline">• </span>
                    <span className="font-medium text-white">MatiSkin</span> — pour les peaux grasses
                  </li>
                  <li className="flex items-center md:list-item">
                    <span className="hidden md:inline">• </span>
                    <span className="font-medium text-white">UniSkin</span> — pour les peaux pigmentées
                  </li>
                </ul>
              </div>

              <p className="pt-2 text-[9.5px] md:text-xs italic text-slate-100 border-t border-white/10 mt-1">
                Des soins ciblés, rapides, efficaces, conçus pour les peaux exigeantes, même les plus sensibles.
              </p>

            </div>
          </div>
        </div>
      </section>

{/* ==========================================
          SECTION 7: UNE PHILOSOPHIE SIMPLE ET ESSENTIELLE
          ========================================== */}
      <section className="relative h-[450px] md:h-[600px] w-full bg-black overflow-hidden">
        {/* Background Image */}
        <Image
          src="/img/marque7.png" // Replace with your image path
          alt="Le silence du miroir"
          fill
          className="object-contain object-right md:object-right"
        />

        {/* Floating Glassmorphism Box */}
        <div className="absolute inset-0 flex items-center justify-center px-4 md:inset-y-0 md:left-0 md:right-auto md:px-16 z-10 w-full md:w-auto">
          <div className="w-full md:max-w-2xl bg-black/40 backdrop-blur-md border border-white/20 p-6 text-center text-white rounded-sm shadow-2xl md:bg-black/20 md:p-12 md:py-16 md:text-left md:border-white/40">
            <h3 className="text-base md:text-2xl font-semibold uppercase tracking-wider mb-4 md:mb-6">
              Une philosophie simple et essentielle
            </h3>

            <div className="space-y-2 text-xs md:text-[15px] font-extralight text-gray-100">
              <p>
                La vision Galby Dermatech repose sur un principe clair :
              </p>
              <p className="text-white font-semibold text-sm md:text-[15px]">
                Soigner. Nourrir. Équilibrer. Protéger.
              </p>
              <p>
                Parace qu’une peau respectée devient une peau confiante.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SECTION 8: AUJOURD'HUI : BIEN PLUS QU'UNE MARQUE
          ========================================== */}
      <section className="relative h-[450px] md:h-[600px] w-full bg-black overflow-hidden">
        {/* Background Image */}
        <Image
          src="/img/marque8.png" // Replace with your image path
          alt="Le silence du miroir"
          fill
          className="object-cover object-left md:object-center"
        />

        {/* Floating Glassmorphism Box */}
        <div className="absolute inset-0 flex items-center justify-center px-4 md:inset-y-0 md:right-0 md:left-auto md:px-16 z-10 w-full md:w-auto font-montserrat">
          <div className="w-full md:max-w-xl bg-black/40 backdrop-blur-md border border-white/20 p-6 text-center text-white rounded-sm shadow-2xl md:bg-black/20 md:p-8 md:text-left md:border-white/40">
            <h3 className="text-base md:text-2xl font-semibold uppercase tracking-wider mb-4 md:mb-6">
              Aujourd’hui : bien plus qu’une marque
            </h3>

            <div className="space-y-2 md:space-y-4 text-xs md:text-[14px] font-extralight text-gray-100">
              <p>
                Aujourd’hui, Galby Dermatech est une expertise dermocosmétique internationale.
              </p>
              <p>
                Une signature scientifique.
              </p>
              <p className="font-semibold text-white">
                Une approche humaine.
              </p>
              <p>
                Ce qui fait la différence n’est pas seulement l’efficacité des formules —
              </p>
              <p className="font-semibold text-white">
                c’est l’intention derrière chaque soin.
              </p>
              <p>
                Galby n’est plus seulement un nom.
              </p>
              <p className="font-semibold text-white">
                C’est une promesse.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}