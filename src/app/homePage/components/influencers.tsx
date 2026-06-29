'use client';
import React, { useRef, useState } from 'react';

const InfluencerProductShowcase = () => {
  const influencers = [
    {
      id: 1,
      image: "./img/influncers.png",
      productName: "Crème Hydratante HYDRASKIN",
      price: "180.00 DH"
    },
    {
      id: 2,
      image: "./img/influncers.png",
      productName: "Crème Hydratante HYDRASKIN",
      price: "180.00 DH"
    },
    {
      id: 3,
      image: "./img/influncers.png",
      productName: "Crème Hydratante HYDRASKIN",
      price: "180.00 DH"
    },
    {
      id: 4,
      image: "./img/influncers.png",
      productName: "Crème Hydratante HYDRASKIN",
      price: "180.00 DH"
    },
    {
      id: 5,
      image: "./img/influncers.png",
      productName: "Crème Hydratante HYDRASKIN",
      price: "180.00 DH"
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
        left: -(cardWidth + 24),
        behavior: 'smooth'
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const cardWidth = (scrollContainerRef.current.children[0] as HTMLDivElement)?.offsetWidth || 320;      
      scrollContainerRef.current.scrollBy({
        left: cardWidth + 24,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="w-full bg-white py-16 pb-40 px-4 font-montserrat max-sm:py-8 max-sm:px-0 max-sm:pb-60">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 max-sm:mb-6 max-sm:px-4">
          <p className="text-gray-900 text-xl max-sm:text-base">Testé par</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 max-sm:text-2xl">
            Vos influenceurs préférés
          </h2>
        </div>

        {/* Product Grid / Horizontal Carousel on Mobile */}
        <div 
          ref={scrollContainerRef}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-sm:flex max-sm:overflow-x-auto max-sm:gap-3 max-sm:px-4 max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-smooth max-sm:cursor-grab max-sm:active:cursor-grabbing max-sm:select-none"
          style={{
            scrollbarWidth: 'none', /* Firefox */
            msOverflowStyle: 'none', /* IE and Edge */
          }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {/* Hide scrollbar for Chrome, Safari and Opera */}
          <style>
            {`
              .max-sm\\:flex::-webkit-scrollbar {
                display: none;
              }
            `}
          </style>
          
          {influencers.map((influencer) => (
            <div 
              key={influencer.id}
              className="group cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-lg max-sm:flex-shrink-0 max-sm:w-[70vw] max-sm:snap-start max-sm:hover:scale-100 max-sm:hover:shadow-none"
            >
              {/* Influencer Image */}
              <div className="relative overflow-hidden mb-4 max-sm:mb-2">
                <img 
                  src={influencer.image} 
                  alt={influencer.productName} 
                  className="w-full h-full object-cover"
                  draggable={false}
                />
              </div>

              {/* Product Info Card */}
              <div className="bg-white rounded border border-black p-4 shadow-sm group-hover:shadow-md transition-shadow duration-300 max-sm:p-2 max-sm:rounded-sm">
                <div className="flex items-center space-x-3 max-sm:space-x-2">
                  {/* Product Image */}
                  <div className="w-12 h-16 border-black rounded flex-shrink-0 flex items-center justify-center max-sm:w-8 max-sm:h-11">
                    <img 
                      src="./img/microbiome1.png" 
                      alt="hydraskin product" 
                      className="max-h-full object-contain"
                    />
                  </div>
                  
                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 text-sm leading-tight mb-2 max-sm:text-[10px] max-sm:mb-0.5 max-sm:font-medium max-sm:line-clamp-2">
                      {influencer.productName}
                    </h3>
                    <p className="text-lg font-bold text-gray-900 max-sm:text-[11px] max-sm:font-bold">
                      {influencer.price}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12 max-sm:mt-8 max-sm:px-4">
          <button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 rounded-full font-semibold text-lg hover:from-pink-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl max-sm:text-base max-sm:px-6 max-sm:py-2.5">
            Découvrir tous les produits
          </button>
        </div>
      </div>
    </div>
  );
};

export default InfluencerProductShowcase;