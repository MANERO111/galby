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
      className="w-full min-h-screen lg:min-h-[70vh] flex flex-col transition-colors duration-500 font-montserrat"
      style={{ backgroundColor: slide.bg }}
    >
      {/* 1. TOP HERO IMAGE SECTION (Full-bleed on mobile, columns on desktop) */}
      <div className="w-full lg:hidden relative aspect-[4/3] ">
        <img
          key={currentSlide}
          src={slide.img}
          alt={`Slide ${currentSlide + 1}`}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main Container for content split */}
      <div className="container mx-auto px-4 flex-1 flex flex-col justify-between py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-full">

          {/* DESKTOP-ONLY IMAGE TARGET CONTAINER */}
          <div className="hidden lg:block relative order-2">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
              <img
                src={slide.img}
                alt={`Slide ${currentSlide + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* TEXT & COPY CONTENT BLOCK */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 lg:space-y-8 order-1">
            
            {/* Slide Title & Subtitle Container */}
            <div className="space-y-4 w-full">
              <h1 className="text-2xl md:text-3xl lg:text-5xl leading-tight whitespace-pre-line tracking-tight text-slate-950">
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
                className="text-sm md:text-base lg:text-xl font-light text-slate-700 whitespace-pre-line max-w-xl mx-auto lg:mx-0" 
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                {slide.subtitle}
              </p>
            </div>

            {/* Action Call to Action Button */}
            <button
              className="px-10 py-3 font-medium transition-all duration-300 border-2 border-slate-900 bg-transparent text-slate-900 hover:bg-slate-900 hover:text-white focus:outline-none"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              {slide.cta}
            </button>

            {/* Bottom Controls / Pagination Wrapper Layout */}
            <div className="w-full flex flex-col items-center lg:items-start space-y-6 pt-4">
              
              {/* Flat Segmented Line Tracker */}
              <div className="flex w-full max-w-[240px] gap-1.5 h-1">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className="h-full flex-1 transition-all duration-300 rounded-full"
                    style={{
                      backgroundColor: index === currentSlide ? slide.accent : 'rgba(0,0,0,0.15)',
                    }}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              {/* Arrow and Text Counters */}
              <div className="flex items-center justify-between w-full md:max-w-[280px] max-w-[95%]">
                <button
                  onClick={prevSlide}
                  className="p-2 rounded-full hover:bg-black/5 active:bg-black/10 transition-colors"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-5 h-5 text-slate-800" />
                </button>

                <div className="flex items-center space-x-1.5 font-medium text-base text-slate-800">
                  <span>{currentSlide + 1}</span>
                  <span className="text-slate-400">/</span>
                  <span className="text-slate-400">{totalSlides}</span>
                </div>

                <button
                  onClick={nextSlide}
                  className="p-2 rounded-full hover:bg-black/5 active:bg-black/10 transition-colors"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-5 h-5 text-slate-800" />
                </button>
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}