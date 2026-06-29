"use client"
import React, { useRef, useState } from 'react';

export default function ProductShowcase(){
  const products = [
    {
      id: 1,
      name: "Uniskin",
      subtitle: "Équilibre & Éclat",
      bgColor: "bg-[#fff7f0]",
      buttonColor: "text-[#593008] border-[#593008]",
      productImage: "img/uniskin.png"
    },
    {
      id: 2,
      name: "Hydraskin",
      subtitle: "Hydratation Intense & Confort",
      bgColor: "bg-[#eafbff]",
      buttonColor: "text-[#0E505E] border-[#0E505E]",
      productImage: "img/hydraSkin.png"
    },
    {
      id: 3,
      name: "Matiskin",
      subtitle: "Maîtrise du Sébum & Matité",
      bgColor: "bg-[#e5ffdd]",
      buttonColor: "text-[#184A08] border-[#184A08]",
      productImage: "img/matiskin.png"
    }
  ];

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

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
      const cardWidth = (scrollContainerRef.current.children[0] as HTMLDivElement)?.offsetWidth || 320;      
      scrollContainerRef.current.scrollBy({
        left: -(cardWidth + 20),
        behavior: 'smooth'
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const cardWidth = (scrollContainerRef.current.children[0] as HTMLDivElement)?.offsetWidth || 320;      
      scrollContainerRef.current.scrollBy({
        left: cardWidth + 20,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="w-full py-16 bg-white overflow-hidden font-montserrat">
      
      {/* --- Header Section --- */}
      <div className="text-center mb-10 px-6">
        <p className="text-lg md:text-xl text-gray-700 font-light mb-2 tracking-wide">
          Trouvez votre partenaire idéal
        </p>
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">
          Nos Gammes
        </h1>
      </div>

      {/* --- Responsive Card Area --- */}
      {/* Mobile: Horizontal swipe behavior with peeking cards | Desktop: Standard 3-column grid */}
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div 
          ref={scrollContainerRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 pb-8 pt-2 max-sm:flex max-sm:overflow-x-auto max-sm:snap-x max-sm:snap-mandatory max-sm:scrollbar-hide scroll-smooth max-sm:-mx-4 max-sm:px-4 max-sm:cursor-grab max-sm:active:cursor-grabbing max-sm:select-none"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <style jsx global>
            {`
              .scrollbar-hide::-webkit-scrollbar {
                display: none;
              }
              .scrollbar-hide {
                -ms-overflow-style: none;
                scrollbar-width: none;
              }
            `}
          </style>
          {products.map((product) => (
            <div
              key={product.id}
              className={`${product.bgColor} w-full max-sm:flex-shrink-0 max-sm:w-[82vw] max-sm:snap-center relative min-h-[520px] md:min-h-[580px] flex flex-col justify-between overflow-hidden`}
            >
              
              {/* Card Meta Content Header */}
              <div className="p-6 md:p-8">
                <h2 className="text-xl md:text-2xl font-normal leading-snug mb-3">
                  <span className="font-bold text-black">{product.name}</span>
                  <span className="text-gray-800"> – {product.subtitle}</span>
                </h2>
                
                <button className={`bg-transparent border-b-2 ${product.buttonColor} px-0 font-semibold text-sm md:text-base pb-0.5 transition-opacity duration-200 hover:opacity-80`}>
                  Achetez Maintenant
                </button>
              </div>

              {/* Product Layout Graphics Area */}
              <div className="w-full flex justify-center items-end px-4 mt-auto">
                <img 
                  src={product.productImage} 
                  alt={`${product.name} product setup group`}
                  className="w-auto max-h-[280px] md:max-h-[340px] object-contain pointer-events-none select-none"
                  draggable={false}
                />
              </div>

            </div>
          ))}
        </div>
      </div>

    </div>
  );
};