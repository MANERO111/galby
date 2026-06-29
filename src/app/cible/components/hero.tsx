import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="w-full md:w-[90%] mx-auto bg-white pt-8 md:py-24 text-[#1a1a1a] font-montserrat">
      {/* 2. Top Navigation Breadcrumbs */}
      <div>      
        <nav className="absolute top-30 left-20 z-10 p-6 md:p-10 uppercase tracking-widest text-[10px] md:text-xs text-gray-700 font-light max-md:hidden">
        <div className="flex items-center space-x-2">
          <Link href="/la-marque" className="hover:text-white underline underline-offset-4 transition-colors">
            La Marque
          </Link>
          <span>&gt;</span>
          <span className="text-gray-400 font-normal">CIBLE de GALBY DERMATECH</span>
        </div>
      </nav></div>

        {/* 1. Header Section */}
        <div className=" md:ml-10 md:mb-12 max-w-5xl max-md:text-center">
        <span className="text-xl md:text-4xl font-light text-gray-900 tracking-wide block mb-1">
            Notre Cible –
        </span>
        <h2 className="text-lg md:text-5xl font-semibold tracking-wider uppercase">
            Une marque pensée pour tous, adoptée <br className='max-md:block hidden' /> par les experts.
        </h2>
        <p className="text-sm md:text-3xl text-gray-900 font-light mt-2 tracking-wider max-md:mb-6">
            Galby Dermatech s’adresse à ceux qui comprennent la peau, la vivent, la conseillent et la soignent.
        </p>
        </div>

        {/* 2. Banner Image with Frosted Glass Badge */}
        <div className="relative w-full max-md:mx-auto max-md:w-[95%]  h-[240px] md:h-[380px] rounded-md md:rounded-lg overflow-hidden shadow-sm mb-12 flex items-center justify-center">
        <Image
            src="/img/cible_hero.png" // Replace with your actual path (the face with closed eyes)
            alt="Close up face with warm light accent"
            fill
            className="object-cover"
            priority
            sizes="(max-w-1024px) 100vw, 1024px"
        />
        
        {/* Frosted Glass Overlay Box */}
        <div className="relative z-10 w-[85%]   max-w-4xl mx-auto px-2 py-2 md:py-2 text-center border  border-white/20 bg-black/20 backdrop-blur-sm rounded-sm shadow-lg">
            <h3 className="text-sm md:text-lg lg:text-2xl font-medium tracking-[0.2em] text-white uppercase leading-relaxed">
            Une seule promesse : une efficacité <br /> prouvée, ressentie et partagée.
            </h3>
        </div>
        </div>



    </section>
  );
}