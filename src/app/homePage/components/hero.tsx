'use client';
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    bg: '#def9ff',
    accent: '#0f9d7a',
    titleParts: [{ text: 'HYDRASKIN ', colored: false, fontWeight: 'bold' }, { text: '– Hydratation Intense \n & Confort Absolu ', colored: false }],
    subtitle: 'Apaisez et protégez votre peau avec notre routine \n experte pour peaux sèches et sensibles.',
    cta: 'Achetez Maintenant',
    img: '/img/pic1.png',
  },
  {
    bg: '#ffdede',
    accent: '#f20606',
    titleParts: [{ text: 'Une peau ', colored: false }, { text: 'saine', colored: true }, { text: '… un cœur \n', colored: false }, { text: 'épanoui', colored: true }],
    subtitle: 'Galby Dermatech, l’expertise du microbiome pour \n une peau saine et équilibrée.',
    cta: 'Achetez Maintenant',
    img: '/img/hero2.png',
  },
  {
    bg: '#ffeedf',
    accent: '#000',
    titleParts: [{ text: 'UNISKIN', colored: false, fontWeight: 'bold' }, { text: '- Équilibre & Éclat', colored: true }],
    subtitle: 'Apaisez et protégez votre peau avec notre routine \n experte pour peaux sèches et sensibles.',
    cta: 'Achetez Maintenant',
    img: '/img/hero3.png',
  },
  {
    bg: '#d9ffda',
    accent: '#000000',
    titleParts: [{ text: 'MATISKIN', colored: true, fontWeight: 'bold' }, { text: ' – Maîtrise du Sébum \n & Matité', colored: false }],
    subtitle: 'Apaisez et protégez votre peau avec notre routine \n experte pour peaux sèches et sensibles.',
    cta: 'Achetez Maintenant',
    img: '/img/hero4.png',
  },
  {
    bg: '#ffdede',
    accent: '#ff0000',
    titleParts: [{ text: 'Pionnier en  \n MICROBIOME-', colored: false }, { text: 'TECH', colored: true }],
    subtitle: 'Une nouvelle dimension efficace pour la  \n santé de la peau',
    cta: 'Lire maintenant',
    img: '/img/hero5.png',
  },
  {
    bg: '#def9ff',
    accent: '#ff0000',
    titleParts: [{ text: 'Pionnier en  \n SYNERGIE DERMA', colored: false }, { text: 'TECH', colored: true }],
    subtitle: 'Une alliance experte d’actifs puissants et \n de technologie avancée pour révéler la \n santé naturelle de la peau.',
    cta: 'Lire maintenant',
    img: '/img/hero6.png',
  },
];

export default function HydraskinShowcase() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = slides.length;
  const slide = slides[currentSlide];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % totalSlides);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);

  return (
    <div
      className="w-full min-h-screen lg:min-h-0 lg:h-[65vh] flex flex-col transition-colors duration-500 font-montserrat  overflow-hidden"
      style={{ backgroundColor: slide.bg }}
    >
      {/* 1. TOP HERO IMAGE SECTION (Full-bleed on mobile only) */}
      <div className="w-full lg:hidden relative aspect-[4/3] ">
        <img
          key={currentSlide}
          src={slide.img}
          alt={`Slide ${currentSlide + 1}`}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main Split Layout Container */}
      <div className="w-full flex-1 flex flex-col lg:flex-row justify-between">
        
        {/* TEXT & COPY CONTENT BLOCK */}
        <div className="w-full lg:w-1/2 px-6 py-8 md:px-12 lg:px-24 lg:py-0 flex flex-col justify-center items-center text-center lg:text-left order-1 relative z-10">
          <div className="space-y-6 lg:space-y-8 w-full max-w-xl">
            
            {/* Slide Title & Subtitle Container */}
            <div className="space-y-4 w-full">
              <h1 className="text-2xl md:text-4xl lg:text-[44px] font-normal leading-tight whitespace-pre-line tracking-tight text-slate-950">
                {slide.titleParts.map((part, i) => (
                  <span
                    key={i}
                    style={{
                      color: part.colored ? slide.accent : '#111111',
                      fontWeight: part.fontWeight ? "700" : "400",
                      fontFamily: 'Montserrat, sans-serif'
                    }}
                  >
                    {part.text}
                  </span>
                ))}
              </h1>
              
              <p 
                className="text-sm md:text-base lg:text-lg font-light text-slate-700 whitespace-pre-line max-w-xl mx-auto lg:mx-0 leading-relaxed" 
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                {slide.subtitle}
              </p>
            </div>

            {/* Action Call to Action Button */}
            <div className="pt-2">
              <button
                className="px-8 py-3 font-medium transition-all duration-300 border border-slate-900 bg-transparent text-slate-900 hover:bg-slate-900 hover:text-white focus:outline-none text-sm md:text-base tracking-wide"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                {slide.cta}
              </button>
            </div>

            {/* Bottom Controls / Pagination Wrapper Layout */}
            {/* Kept flex-col on desktop to put tracker lines cleanly above the controls */}
            <div className="w-full flex flex-col justify-end items-center space-y-4 pt-10 center">
              
              {/* Flat Segmented Line Tracker */}
              <div className="flex w-full max-w-[180px] gap-1.5 h-[2px]">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className="h-full flex-1 transition-all duration-300"
                    style={{
                      backgroundColor: index === currentSlide ? '#111111' : 'rgba(0,0,0,0.15)',
                    }}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              {/* Arrow and Text Counters */}
              <div className="flex items-center justify-between w-full max-w-[80%]">
                <button
                  onClick={prevSlide}
                  className="p-1 text-slate-800 hover:opacity-60 transition-opacity"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
                </button>

                <div className="flex items-center space-x-1.5 font-medium text-sm text-slate-900 tracking-wider">
                  <span>{currentSlide + 1}</span>
                  <span className="text-slate-400">/</span>
                  <span className="text-slate-400">{totalSlides}</span>
                </div>

                <button
                  onClick={nextSlide}
                  className="p-1 text-slate-800 hover:opacity-60 transition-opacity"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-4 h-4 stroke-[1.5]" />
                </button>
              </div>

            </div>

          </div>
        </div>

        {/* DESKTOP-ONLY IMAGE TARGET CONTAINER */}
        <div className="hidden lg:block w-1/2 h-full order-2 relative">
          <img
            src={slide.img}
            alt={`Slide ${currentSlide + 1}`}
            className="w-full h-full object-cover"
          />
        </div>

      </div>
    </div>
  );
}