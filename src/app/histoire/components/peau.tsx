import React from 'react';
import Image from 'next/image';
import { ChevronsUp } from 'lucide-react'; 

export default function HeroSection() {
  return (
    <section className="relative min-h-[600px] w-full font-montserrat flex flex-col items-center justify-center overflow-hidden px-4 py-60 text-center text-white max-md:py-24 max-md:min-h-[60vh]">
      {/* 1. Main Background Image */}
      <div className="absolute inset-0 -z-30">
        <Image
          src="/img/peau_bg.jpg" // Replace with your actual path
          alt="Swiss Alps Background"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Subtle dark overlay to ensure text readability */}
        <div className="absolute inset-0 bg-linear-to-r from-[#A50E0E57] to-[#ce7b7b] mix-blend-multiply" />
      </div>

      {/* 2. Centered Red Heart Asset */}
      <div className="absolute inset-0 -z-20 flex items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[600px] aspect-square opacity-80 mix-blend-normal max-md:max-w-[70vw]">
          <Image
            src="/img/heart.png" // Replace with your actual path
            alt="Background Heart"
            fill
            className="object-contain"
          />
        </div>
      </div>

      {/* 3. Content Container */}
      <div className="relative max-w-6xl mx-auto flex flex-col items-center w-full">
        
        {/* Quote Block with Floating Quotation Marks */}
        <div className="relative px-8 md:px-16 mb-12 max-md:mb-8 max-md:px-4">
          {/* Left Quote PNG */}
          <div className="absolute left-20 top-0 -translate-y-4 w-8 h-8 md:w-18 md:h-18 max-md:left-0 max-md:-top-6 max-md:w-5 max-md:h-5">
            <Image 
              src="/img/dbl_quotes.png" // Replace with your actual path
              alt="Quote Open" 
              width={48} 
              height={48} 
              className="object-contain"
            />
          </div>

          {/* Main Text */}
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold tracking-wide uppercase leading-tight drop-shadow-md max-md:text-lg max-md:inline">
            La peau raconte une histoire, <br  />
          </h1>
          <h1 className="text-2xl md:text-4xl lg:text-4xl font-light uppercase max-md:text-lg max-md:inline max-md:ml-1">
            mais l'amour de soi en écrit la plus belle page.
          </h1>

          {/* Right Quote PNG */}
          <div className="absolute right-5 bottom-0 translate-y-4 w-8 h-8 md:w-18 md:h-18 max-md:right-0 max-md:bottom-auto max-md:top-full max-md:w-5 max-md:h-5">
            <Image 
              src="/img/dbl_quotes.png" // Replace with your actual path
              alt="Quote Close" 
              width={48} 
              height={48} 
              className="object-contain"
            />
          </div>
        </div>
 
        {/* 4. Interactive Call-To-Action Elements */}
        <div className="flex flex-col items-center gap-6 max-md:gap-4 max-md:w-full">
          {/* Primary CTA Box */}
          <a
            href="#discover"
            className="border border-white/80 backdrop-blur-sm px-8 py-4 text-sm md:text-base tracking-wider uppercase transition-all duration-300 hover:bg-white hover:text-gray-900 max-md:w-11/12 max-md:py-3 max-md:text-xs max-md:px-4"
          >
            Découvrir les gammes Galby Dermatech
          </a>

          {/* Secondary "Watch Video" Link */}
          <a
            href="#video"
            className="group flex items-center gap-2 text-xs md:text-sm border border-white/60 p-4 rounded-4xl tracking-widest uppercase text-white/90 hover:text-white transition-colors max-md:py-2 max-md:px-4 max-md:text-[10px]"
          >
            <span className="flex items-center justify-center w-6 h-6 rounded-full transition-transform group-hover:-translate-y-0.5 max-md:w-4 max-md:h-4">
                <ChevronUpMobile className="w-6 h-6 text-white max-md:w-4 max-md:h-4" />
            </span>
            Voir la vidéo complète
          </a>
        </div>

      </div>
    </section>
  );
}

// Inline fallback for custom scaling support on mobile context
function ChevronUpMobile({ className }: { className?: string }) {
  return (
    <ChevronsUp className={className} />
  );
}