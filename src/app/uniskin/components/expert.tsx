"use client";
import React from 'react';
import Image from 'next/image';

export default function HydraskinExpertSection() {
  // Data for the 4 blue heart benefits
  const benefits = [
    { text: "Réduction visible des taches pigmentaires" },
    { text: "Unification du teint" },
    { text: "Hydratation et protection quotidienne" },
    { text: "Teint lumineux, doux et homogène" }
  ];

  return (
    <section className="w-full bg-white py-6 md:py-16 text-gray-900 font-montserrat select-none md:pb-40">
      <div className="w-full md:max-w-[80%] mx-auto px-4 flex flex-col items-center">
        
        {/* 1. TOP MAIN PARAGRAPH BLOCKS */}
        <div className="text-center max-w-5xl mb-12">
          <h2 className="text-xs md:text-xl font-bold tracking-wider mb-4 text-gray-950">
            Chez Galby Dermatech, nous croyons qu’une peau unifiée est une peau apaisée et fière de sa lumière naturelle.
          </h2>
          <p className="text-md md:text-5xl font-light leading-tight text-gray-900 max-w-5xl mx-auto">
            <span className="bg-[#fec89a] text-gray-950 px-2 py-0.5 inline-block font-normal mt-1">
              La gamme Uniskin 
            </span>
            cible les peaux pigmentées <br className='max-md:hidden block' /> grâce à une action éclaircissante douce et <br className="max-md:hidden block" /> réparatrice inspirée de la biotechnologie suisse.

          </p>
        </div>

        {/* 2. SUB-HEADER BLOCKS */}
        <div className="text-center max-w-7xl md:mb-14">
          <h3 className="text-xs md:text-2xl font-bold mb-2 tracking-wide text-gray-950">
            Approche experte :
          </h3>
          <p className="text-[8px] md:text-2xl text-gray-900 font-light leading-relaxed">
            Grâce à la technologie Microbiome-Tech™, nos formules agissent à la source des <br className="max-md:hidden block" /> déséquilibres pigmentaires, sans irriter ni décaper la peau.
          </p> <br className="max-md:hidden block" />
          <p className="text-[8px] md:text-2xl text-gray-900 font-light leading-relaxed">
           Elles associent des actifs tels que la vitamine C stabilisée, l’acide kojique, et des enzymes <br className="max-md:hidden block" /> éclaircissantes, pour restaurer l’uniformité et l’éclat naturel du teint..
          </p>
        </div>

        {/* 3. OVERLAPPING BLUE HEART DIAGRAM FLOW USING HEART_BLUE.PNG */}
        <div className="w-full flex overflow-x-auto no-scrollbar md:overflow-visible justify-start md:justify-center md:grid md:grid-cols-4 gap-y-8 gap-x-0 items-center px-4 md:px-0 max-w-7xl pb-4">
          {benefits.map((item, index) => (
            <div 
              key={index} 
              className="relative min-w-[100px] w-[120px] sm:min-w-[240px] sm:w-[240px] md:w-auto aspect-[1.1] flex items-center justify-center -ml-5 sm:-ml-6 md:-ml-4 lg:-ml-6 first:ml-0 flex-shrink-0"
            >
              {/* Your Blue PNG Heart Asset */}
              <Image 
                src="/img/heart_brown.png" 
                alt="Blue heart background frame" 
                fill 
                className="object-contain" 
              />
              
              {/* Text Content inside the blue heart geometry */}
              <p className="relative z-10 text-center px-5 sm:px-6 text-[8px] sm:text-sm md:text-xl font-medium text-gray-900 max-w-[240px] mb-2 sm:mb-10 md:mb-12 leading-snug">
                {item.text}
              </p>
            </div>
          ))}
        </div>

      </div>

      {/* Global CSS Inject to hide scrollbar styling seamlessly for the horizontal view on mobile */}
      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}