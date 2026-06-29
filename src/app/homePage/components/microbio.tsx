import React from 'react';

const MicrobiomeHero = () => {
  return (
    <div>
      {/* Main Hero Section */}
      <div className="bg-[#FFF4F4] min-h-2/3 flex items-center font-montserrat">
        <div className="container mx-auto px-4 py-10">
          {/* Mobile: flex-col-reverse shifts image to the bottom, matching the screenshot sequence */}
          <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
            
            {/* Left Side - Image */}
            <div className="relative w-full max-w-md mx-auto lg:max-w-none">
              <div className="relative">
                {/* Main image placeholder - replace with actual image */}
                  <img 
                    src="img/microbio.png" 
                    alt="Woman with skincare magnifying glass"
                    className="w-full h-auto object-cover"
                  />
              </div>
            </div>

            {/* Right Side - Content */}
            {/* Mobile: Forced text centering items-center & text-center */}
            <div className="space-y-6 lg:space-y-8 flex flex-col items-center lg:items-start text-center lg:text-left">
              <div>
                <p className="text-gray-900 inline border-b-2 text-xs lg:text-sm font-semibold tracking-wider uppercase mb-4">
                  notre plus
                </p>
                
                <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-light leading-tight mt-4 mb-4 lg:mb-6">
                  <span className="text-gray-900">Pionnier en </span>
                  <br />
                  <span className="text-gray-900 font-bold block sm:inline">SYNERGIE DERMA</span>
                  <span className="text-red-500 font-normal">TECH</span>
                </h1>
                
                <p className="text-sm md:text-base lg:text-xl font-light text-gray-900 mb-6 lg:mb-8 leading-relaxed font-montserrat max-w-xl">
                  Une alliance intelligente d’actifs puissants et de <br className="hidden lg:block" /> technologie avancée pour la santé de la peau.
                </p>
              </div>
              
              <div className="space-y-6 flex flex-col items-center lg:items-start">
                <p className="text-gray-700 lg:text-gray-900 leading-relaxed text-sm md:text-base text-center lg:text-justify font-montserrat font-normal max-w-xl">
                  Découvrez l’excellence suisse au service d’une peau visiblement transformée.<br className="hidden lg:block" />
                  La Synergie Dermatech associe des actifs dermatologiques ciblés à la <br className="hidden lg:block" />
                   Microbiome-Tech enrichie en prébiotiques et postbiotiques pour agir en <br className="hidden lg:block" />
                   profondeur tout en respectant l’équilibre cutané.<br className="hidden lg:block" />
                  <span className="font-semibold block mt-3">Résultat : une peau plus claire, uniforme, équilibrée et durablement saine.</span>
                </p>
                
                <button className="border-2 font-montserrat border-gray-800 text-gray-800 bg-transparent px-8 py-3 hover:bg-gray-800 hover:text-white transition-colors duration-300 font-medium tracking-wide mt-2">
                  Lire maintenant
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

     <div className="bg-white py-8 lg:py-24 font-montserrat">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Main Section Outline Wrapper */}
        <div className="border-2 border-dashed border-gray-300 rounded-xl lg:rounded-none p-2 lg:p-0">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y-2 md:divide-y-0 md:divide-x-2 divide-dashed divide-gray-300">
            
            {/* --- Feature 1: Science --- */}
            <div className="flex flex-row md:flex-col lg:flex-row items-start md:items-center lg:items-start gap-4 lg:gap-6 p-5 lg:p-8 min-h-[140px] md:min-h-[180px]">
              {/* Left-aligned Icon on Mobile / Center-top on Tablet */}
              <div className="flex-shrink-0 flex items-center justify-center w-14 h-14 md:w-32 md:h-32 lg:w-24 lg:h-24">
                <img 
                  src="img/revolution.png" 
                  alt="La puissance de la Synergie" 
                  className="w-full h-full object-contain" 
                />
              </div>
              {/* Text Container */}
              <div className="flex-1 text-left md:text-center lg:text-left">
                <h3 className="text-base lg:text-xl font-bold text-gray-900 mb-1 lg:mb-2 leading-snug">
                  La puissance de la <br className="hidden lg:block" /> Synergie
                </h3>
                <p className="text-gray-600 text-xs lg:text-sm leading-relaxed font-light">
                  Plongez dans une approche complète qui combine actifs correcteurs performants et équilibre du microbiome pour des résultats visibles et durables.
                </p>
              </div>
            </div>

            {/* --- Feature 2: Microbiome --- */}
            <div className="flex flex-row md:flex-col lg:flex-row items-start md:items-center lg:items-start gap-4 lg:gap-6 p-5 lg:p-8 min-h-[140px] md:min-h-[180px]">
              {/* Left-aligned Icon on Mobile / Center-top on Tablet */}
              <div className="flex-shrink-0 flex items-center justify-center w-14 h-14 md:w-32 md:h-32 lg:w-24 lg:h-24">
                <img 
                  src="img/microbiome.png" 
                  alt="Favorable à l'équilibre cutané" 
                  className="w-full h-full object-contain" 
                />
              </div>
              {/* Text Container */}
              <div className="flex-1 text-left md:text-center lg:text-left">
                <h3 className="text-base lg:text-xl font-bold text-gray-900 mb-1 lg:mb-2 leading-snug">
                  Favorable à <br className="hidden lg:block" /> l’équilibre cutané
                </h3>
                <p className="text-gray-600 text-xs lg:text-sm leading-relaxed font-light">
                  La Synergie Dermatech renforce les défenses naturelles de la peau, optimise son renouvellement et améliore sa résistance face aux agressions extérieures.
                </p>
              </div>
            </div>

            {/* --- Feature 3: Swiss Made --- */}
            <div className="flex flex-row md:flex-col lg:flex-row items-start md:items-center lg:items-start gap-4 lg:gap-6 p-5 lg:p-8 min-h-[140px] md:min-h-[180px]">
              {/* Left-aligned Icon on Mobile / Center-top on Tablet */}
              <div className="flex-shrink-0 flex items-center justify-center w-14 h-14 md:w-32 md:h-32 lg:w-24 lg:h-24">
                <img 
                  src="img/swis.png" 
                  alt="Swiss-Made" 
                  className="w-full h-full object-contain" 
                />
              </div>
              {/* Text Container */}
              <div className="flex-1 text-left md:text-center lg:text-left">
                <h3 className="text-base lg:text-xl font-bold text-gray-900 mb-1 lg:mb-2 leading-snug">
                  Swiss-Made
                </h3>
                <p className="text-gray-600 text-xs lg:text-sm leading-relaxed font-light">
                  Conçue avec la précision suisse, chaque formule garantit efficacité, sécurité et respect de la peau, grâce à des ingrédients rigoureusement sélectionnés.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
    </div>
  );
};

export default MicrobiomeHero;