import React from 'react';
import Image from 'next/image';

export default function AboutMissionSection() {
  return (
    <section className="w-full bg-[#fcfcfc] py-2 md:py-2 text-[#1a1a1a] font-montserrat">
      {/* 1. TOP SECTION: Founder Quote */}
      <div className="w-full  mx-auto px-4 mb-16 md:mb-24 text-center">
        {/* Breadcrumbs */}
        <nav className="text-[10px] md:text-xs tracking-widest uppercase text-gray-400 mb-6 flex justify-left items-center gap-2">
          <a href="#marque" className="hover:text-gray-600 transition-colors underline decoration-gray-300 underline-offset-4">LA MARQUE</a>
          <span className="text-gray-300 font-light">&gt;</span>
          <span className="text-gray-600 font-medium">NOTRE ADN</span>
        </nav>

        {/* Quote Container */}
        <div className="relative max-w-7xl mx-auto px-6 md:px-16 py-4">
          {/* Left Quote PNG */}
          <div className="absolute left-0 top-0 w-6 h-6 md:w-8 md:h-8">
            <Image 
              src="/img/r_quotes.png" // Replace with your actual path
              alt="Quote Open" 
              width={32} 
              height={32} 
              className="object-contain"
            />
          </div>

          {/* Main Quote Text */}
          <h2 className="text-lg md:text-4xl lg:text-4xl font-light text-gray-800  w-full  mx-auto">
            J'ai créé Galby pour que chaque personne, puisse se <br className='hidden md:block' /> regarder à nouveau avec confiance et douceur.
          </h2>

          {/* Right Quote PNG */}
          <div className="absolute right-0 bottom-0 w-6 h-6 md:w-8 md:h-8">
            <Image 
              src="/img/r_quotes.png" // Replace with your actual path
              alt="Quote Close" 
              width={32} 
              height={32} 
              className="object-contain"
            />
          </div>
        </div>

        {/* Author */}
        <p className="text-sm md:text-md tracking-wide text-gray-800 mt-8 font-light">
          Jihane Hrichi, <span className="font-normal text-gray-800">Fondatrice de Galby Dermotech</span>
        </p>
      </div>

      {/* 2. BOTTOM SECTION: Our Mission (Split Layout) */}
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
        {/* Left Column: Image */}
        <div className="relative w-full aspect-[5/4] md:aspect-[3/4] bg-gray-100 overflow-hidden shadow-sm">
          <Image
            src="/img/notreMission.png" // Replace with your actual path
            alt="Woman touching her face smiling"
            fill
            className="object-cover "
            sizes="(max-w-768px) 100vw, 50vw"
          />
        </div>

        {/* Right Column: Text Content */}
        <div className="flex flex-col justify-center space-y-6 text-gray-900 font-montserrat text-center md:text-left">
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-black mb-4">
            Notre mission
          </h3>

          <p className="text-md md:text-lg leading-relaxed font-light">
            Apporter à chaque peau des soins dermocosmétiques haute performance qui agissent avec intelligence et précision.
          </p>

          <p className="text-md md:text-lg leading-relaxed italic font-medium text-gray-900">
            Nos formules sont conçues pour soigner, rééquilibrer, nourrir intensément, renforcer et protéger la barrière cutanée, tout en respectant son écosystème naturel.
          </p>

          <p className="text-sm md:text-lg leading-relaxed font-light text-gray-900">
            Nous nous engageons aux côtés de nos partenaires — médecins, pharmaciens et parapharmacies —{' '}
            <strong className="font-semibold text-black">
              en proposant des solutions à l'efficacité prouvée, aux résultats visibles et mesurables
            </strong>
            , développées selon les principes de la{' '}
            <strong className="font-semibold text-black">Synergie Dermotech</strong>, combinant actifs ciblés, microbiome-tech, prébiotiques et postbiotiques.
          </p>
        </div>
      </div>
    </section>
  );
}