import React from 'react';

const PhilosophySection = () => {
  return (
    <div className="bg-[#FFF4F4] py-16 font-montserrat">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gray-600 text-md font-medium tracking-wider uppercase mb-2">
            À propos
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
            NOTRE PHILOSOPHIE
          </h2>
        </div>

        {/* Philosophy Items */}
        <div className="space-y-0">
          
          {/* Item 1 - LA FORMULATION */}
          <div className="grid lg:grid-cols-2  items-center">
            {/* Image */}
            <div className="relative h-80 lg:h-96">
              <img 
                src="/img/formulation.png" 
                alt="Green skincare formulation with bubbles"
                className="w-full h-full object-cover"
              />
              {/* Green overlay effect to match the original */}
              <div className="absolute inset-0 bg-green-200 mix-blend-overlay opacity-60"></div>
            </div>
            
            {/* Content */}
            <div className="p-8 lg:p-12 h-80 lg:h-96 flex flex-col justify-center text-center md:text-left">
              <h3 className="text-xl lg:text-2xl font-semibold text-gray-900 mb-4">
                1. LA SCIENCE
              </h3>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Nous nous appuyons sur la science du microbiote pour des résultats visibles et durables.
              </p>
              <button className="text-gray-600 underline text-sm hover:text-gray-800 transition-colors  text-center md:text-left">
                Lire maintenant
              </button>
            </div>
          </div>

          {/* Item 2 - LA SCIENCE & LA VÉRITÉ */}
          <div className="grid lg:grid-cols-2 items-center">
            {/* Content - Left side */}
            <div className="p-8 lg:p-12 h-80 lg:h-96 flex flex-col justify-center order-2 lg:order-1 text-center md:text-left">
              <h3 className="text-2xl lg:text-3xl font-semibold text-gray-900 mb-4">
                2. L’INNOVATION
              </h3>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Nous innovons avec douceur pour offrir des soins précis, sans compromis pour la peau.
              </p>
              <button className="text-gray-600 underline text-sm hover:text-gray-800 transition-colors  text-center lg:text-left">
                Lire maintenant
              </button>
            </div>
            
            {/* Image - Right side */}
            <div className="relative h-80 lg:h-96 order-1 lg:order-2">
              <img 
                src="img/science.png" 
                alt="Laboratory glassware and scientific equipment"
                className="w-full h-full object-cover"
              />
              {/* Blue overlay effect to match the original */}
              <div className="absolute inset-0 bg-blue-900 mix-blend-overlay opacity-40"></div>
            </div>
          </div>

          {/* Item 3 - Soutien au bien-être des femmes */}
          <div className="grid lg:grid-cols-2 items-center">
            {/* Image */}
            <div className="relative h-80 lg:h-96">
              <img 
                src="img/soutien.png" 
                alt="Happy woman with arms spread enjoying freedom"
                className="w-full h-full object-cover"
              />
              {/* Warm overlay effect */}
              <div className="absolute inset-0 bg-orange-200 mix-blend-overlay opacity-30"></div>
            </div>
            
            {/* Content */}
            <div className=" p-8 lg:p-12 h-80 lg:h-96 flex flex-col justify-center text-center md:text-left ">
              <h3 className="text-2xl lg:text-3xl font-semibold text-gray-900 mb-4">
                3. LE BIEN-ÊTRE
              </h3>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Nous respectons la peau, nous préservons son équilibre et révélons son éclat naturel.
              </p>
              <button className="text-gray-600 underline text-sm hover:text-gray-800 transition-colors text-center md:text-left">
                Lire maintenant
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PhilosophySection;