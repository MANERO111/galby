"use client";
import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { Star } from 'lucide-react';

export default function RoutineGrid() {
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleTouchStart = (e: React.TouchEvent | TouchEvent) => {
    setTouchEnd(null);
    setTouchStart((e as React.TouchEvent).targetTouches ? (e as React.TouchEvent).targetTouches[0].clientX : (e as TouchEvent).touches[0].clientX);
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent | TouchEvent) => {
    if (!isDragging) return;
    setTouchEnd((e as React.TouchEvent).targetTouches ? (e as React.TouchEvent).targetTouches[0].clientX : (e as TouchEvent).touches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) {
      setIsDragging(false);
      return;
    }
   
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
   
    if (isLeftSwipe) {
      scrollRight();
    } else if (isRightSwipe) {
      scrollLeft();
    }
   
    setIsDragging(false);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setTouchStart(e.clientX);
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !touchStart) return;
    e.preventDefault();
    setTouchEnd(e.clientX);
  };

  const handleMouseUp = () => {
    if (!touchStart || !touchEnd) {
      setIsDragging(false);
      return;
    }
   
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
   
    if (isLeftSwipe) {
      scrollRight();
    } else if (isRightSwipe) {
      scrollLeft();
    }
   
    setIsDragging(false);
    setTouchStart(null);
    setTouchEnd(null);
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const cardWidth = (scrollContainerRef.current.firstChild as HTMLDivElement)?.offsetWidth || 320;      
      scrollContainerRef.current.scrollBy({
        left: -(cardWidth + 16), // card width + gap (approx)
        behavior: 'smooth'
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const cardWidth = (scrollContainerRef.current.firstChild as HTMLDivElement)?.offsetWidth || 320;      
      scrollContainerRef.current.scrollBy({
        left: cardWidth + 16, // card width + gap (approx)
        behavior: 'smooth'
      });
    }
  };

  const products = [
    {
      badge: "PROTECTION QUOTIDIENNE ET HYDRATATION PROLONGÉE.",
      image: "/img/hydraskin_product.png", // Replace with your actual product PNG path
      title: "Crème Solaire Invisible SPF50+ HYDRASKIN",
      rating: "5.0",
      reviews: "421 Reviews",
      price: "250.00DH",
      inStock: true
    },
    {
      badge: "REGARD APAISÉ ET LUMINEUX",
      image: "/img/hydraskin_product.png", // Replace with your actual product PNG path
      title: "Crème Contour Des Yeux Rides & Poches & Cernes 3 en 1 HYDRASKIN",
      rating: "5.0",
      reviews: "421 Reviews",
      price: "250.00DH",
      inStock: true
    },
    {
      badge: "NUTRITION & CONFORT IMMÉDIAT",
      image: "/img/hydraskin_product.png", // Replace with your actual product PNG path
      title: "Crème Hydratante Confort Absolu HYDRASKIN",
      rating: "5.0",
      reviews: "421 Reviews",
      price: "250.00DH",
      inStock: true
    },
    {
      badge: "NUTRITION & CONFORT IMMÉDIAT",
      image: "/img/hydraskin_product.png", // Replace with your actual product PNG path
      title: "Crème Hydratante Confort Absolu HYDRASKIN",
      rating: "5.0",
      reviews: "421 Reviews",
      price: "250.00DH",
      inStock: true
    },
    {
      badge: "EFFET GLOWY NATUREL",
      image: "/img/hydraskin_product.png", // Replace with your actual product PNG path
      title: "Sérum Éclat Vitamine C HYDRASKIN",
      rating: "5.0",
      reviews: "421 Reviews",
      price: "250.00DH",
      inStock: true
    }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-2 md:py-12 font-montserrat pb-60">
      
      {/* Section Title */}
      <h2 className="text-md md:text-3xl font-bold text-center text-slate-900 mb-2 md:mb-10">
        Routine recommandée :
      </h2>

      {/* Scrollable Container */}
      <div 
        ref={scrollContainerRef}
        className="flex md:gap-12 gap-4 overflow-x-auto snap-x snap-mandatory hide-scrollbar select-none cursor-grab active:cursor-grabbing"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {products.map((product, index) => (
          <div 
            key={index} 
            className="flex-shrink-0 w-[calc((100%-2rem)/3)] md:w-[calc((100%-6rem)/3)] flex flex-col h-full bg-white rounded-xl overflow-hidden snap-start"
          >
            
            {/* Card Visual Container (Light blue background) */}
            <div className="relative flex flex-col items-center bg-[#f4faff] rounded-xl pb-10 pt-0 w-full aspect-[3/5] md:aspect-[4/5]">
              
              {/* Product Benefit Tag Header */}
              <div className="w-full bg-[#d6ebff] text-black text-[6px] md:text-md font-semibold text-center tracking-wide uppercase md:px-4 md:py-4 min-h-[30px] md:min-h-[80px] flex items-center justify-center rounded-t-lg">
                {product.badge}
              </div>

              {/* Product PNG Asset */}
              <div className="relative flex-1 w-full max-w-[400px] h-[450px] mt-6 transition-transform hover:scale-105 duration-300">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-contain drop-shadow-md"
                />
              </div>
            </div>

            {/* Product Meta Data Details */}
            <div className="flex flex-col flex-1 pt-1 md:pt-4 px-2">
              <h3 className="text-[6px] md:text-base font-semibold text-slate-900 min-h-[30px] md:min-h-[40px] line-clamp-2 leading-snug">
                {product.title}
              </h3>

              {/* Star Rating & Inventory Row */}
              <div className="flex items-center justify-between md:mt-3 md:mb-4 text-xs">
                <div className="flex items-center gap-1.5 text-slate-600">
                  <Star className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                  <span className="text-[7px] font-bold text-slate-800">{product.rating}</span>
                  <span className="text-[7px] text-slate-400">({product.reviews})</span>
                </div>
                {product.inStock && (
                  <span className="text-[5px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                    In Stock
                  </span>
                )}
              </div>

              {/* Pricing */}
              <div className="mt-auto text-xs md:text-2xl font-black text-slate-700 tracking-tight">
                {product.price}
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}