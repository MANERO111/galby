import React from 'react';
import Image from 'next/image';

export default function PhilosophySection() {
  return (
    <section className="w-full bg-[#fcfcfc] py-6  text-[#1a1a1a] font-montserrat">
      <div className="max-w-7xl mx-auto px-0 md:px-4">
        
        {/* 1. Header Section */}
        <div className="mb-10 md:mb-14 text-center md:text-left ">
          <span className="text-xl md:text-4xl font-light text-gray-900 tracking-wide block mb-1">
            Notre philosophie —
          </span>
          <h2 className="text-2xl md:text-4xl font-bold tracking-wider uppercase">
            LA SYNERGIE DERMA<span className="text-[#e1251b]">TECH</span>
          </h2>
          <p className="text-sm md:text-xl text-gray-900 font-light mt-2 tracking-wide">
            Une vision qui unit la science, l'innovation et le respect de la peau
          </p>
        </div>

        {/* 2. Banner Image with Frosted Glass Badge */}
        <div className="relative w-full h-[240px] md:h-[380px]  md:rounded-lg overflow-hidden shadow-sm mb-12 flex items-center justify-center">
          <Image
            src="/img/philosophie.png" // Replace with your actual path (the face with closed eyes)
            alt="Close up face with warm light accent"
            fill
            className="object-cover"
            priority
            sizes="(max-w-1024px) 100vw, 1024px"
          />
          
          {/* Frosted Glass Overlay Box */}
          <div className="relative z-10 w-[85%] max-w-2xl mx-auto px-6 py-4 md:py-6 text-center border border-white/20  backdrop-blur-md rounded-sm shadow-lg">
            <h3 className="text-sm md:text-lg lg:text-2xl font-medium tracking-[0.2em] text-white uppercase leading-relaxed">
              La première marque qui a <br />
              ressenti, écouté et répondu
            </h3>
          </div>
        </div>

        {/* 3. Bottom Editorial Copy */}
        <div className="max-w-5xl mx-auto text-center space-y-4 text-gray-900 font-light text-sm md:text-lg leading-relaxed">
          <p>
            Chez <strong className="font-semibold text-black">Galby Dermotech</strong>, la beauté n'est pas une promesse superficielle — c'est une science vivante, intelligente <br className="hidden md:inline" /> 
            et profondément humaine. Notre philosophie repose sur une conviction simple mais essentielle :
          </p>
          
          <p className="text-black font-bold text-xs md:text-xl tracking-wide py-2">
            la peau n'a pas besoin d'être transformée, elle a besoin d'être comprise.
          </p>
          
          <p className="text-xs md:text-lg text-gray-900 tracking-wide">
            C'est de cette conviction qu'est née notre signature scientifique exclusive :
          </p>
        </div>

      </div>
    </section>
  );
}