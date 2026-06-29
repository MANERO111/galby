'use client';
import React, { MouseEventHandler, useRef, useState } from 'react';

const GalbyBlogSection = () => {
  const scrollContainerRef = useRef <HTMLDivElement | null>(null);
  const [touchStart, setTouchStart] = useState<number | null> (null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleTouchStart = (e : React.TouchEvent | TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
    setIsDragging(true);
  };

  const handleTouchMove = (e : React.TouchEvent | TouchEvent) => {
    if (!isDragging) return;
    setTouchEnd(e.targetTouches[0].clientX);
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

  // Mouse handlers for desktop dragging
  const handleMouseDown = (e : React.MouseEvent) => {
    setTouchStart(e.clientX);
    setIsDragging(true);
  };

  const handleMouseMove = (e : React.MouseEvent) => {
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

  // Scroll functions for carousel
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const cardWidth = (scrollContainerRef.current as HTMLDivElement)?.offsetWidth || 320;      
      scrollContainerRef.current.scrollBy({
        left: -(cardWidth + 24), // card width + gap
        behavior: 'smooth'
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const cardWidth = (scrollContainerRef.current as HTMLDivElement)?.offsetWidth || 320;      
      scrollContainerRef.current.scrollBy({
        left: cardWidth + 24, // card width + gap
        behavior: 'smooth'
      });
    }
  };
  const blogPosts = [
    {
      id: 1,
      title: "Comment choisir le bon produit selon son type de peau",
      date: "29 août",
      image: "/api/placeholder/300/200",
      featured: false
    },
    {
      id: 2,
      title: "Quelles erreurs éviter dans sa routine beauté ?",
      date: "29 août",
      image: "/api/placeholder/300/200",
      featured: false
    },
    {
      id: 3,
      title: "Le microbiome : le secret d'une peau saine et équilibrée",
      date: "29 août",
      image: "/api/placeholder/300/200",
      featured: false
    },
    {
      id: 4,
      title: "Nutrition & beauté : les aliments qui boostent votre peau",
      date: "29 août",
      image: "/api/placeholder/300/200",
      featured: false
    },
    {
      id: 5,
      title: "Pourquoi le contour des yeux a-t-il besoin d'un soin spécifique ?",
      date: "29 août",
      image: "/api/placeholder/300/200",
      featured: false
    },
    {
      id: 6,
      title: "5 erreurs courantes en soin de la peau",
      date: "29 août",
      image: "/api/placeholder/300/200",
      featured: false
    },
    {
      id: 7,
      title: "Pourquoi le contour des yeux a-t-il besoin d'un soin spécifique ?",
      date: "29 août",
      image: "/api/placeholder/300/200",
      featured: false
    }
  ];

  return (
    <div className="w-full font-sans">
      {/* Top Banner Image */}
      <div className="w-full h-auto bg-gradient-to-r from-blue-200 via-blue-300 to-blue-400 relative overflow-hidden">
        <img 
          src="/img/sunProtection.png" 
          alt="Dermatech banner"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Title Section */}
      <div className="py-16 text-center">
        <h2 className="text-4xl font-black text-gray-900 tracking-wide">Galby dermatech Memo</h2>
      </div>

      {/* Blog Section */}
      <div className="max-w-7xl mx-auto px-6 pb-16">
        {/* Featured Post */}
        <div className="mb-12">
          <div className="relative group cursor-pointer">
            <div className="relative h-96 rounded-lg overflow-hidden">
              {/* Eye Image Background */}
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: "url('/img/dermatologie.jpg')"
                }}
              >
              </div>
              
              {/* Red overlay text box */}
              <div className="absolute bottom-0 right-0 bg-red-500 text-white p-6 w-80">
                <h3 className="text-xl font-bold mb-3 leading-tight">
                  Pourquoi le contour des yeux a-t-il besoin d'un soin spécifique ?
                </h3>
                <p className="text-sm opacity-90">29 août</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile grid (3-3-1) — mobile only, desktop untouched */}
        <div className="grid grid-cols-3 gap-3 md:hidden ">
          {blogPosts.map((post, index) => (
            <div
              key={post.id}
              className={`group cursor-pointer ${
                index === blogPosts.length - 1 && blogPosts.length % 3 === 1
                  ? 'col-span-3 mx-auto justify-center w-2/6'
                  : 'col-span-1 '
              }`}
            >
              <div className="bg-gray-200 h-24 rounded-md mb-2 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400"></div>
              </div>
              <h3 className="font-bold text-gray-900 mb-1 text-xs leading-snug">
                {post.title}
              </h3>
              <p className="text-[11px] text-gray-500 font-medium">{post.date}</p>
            </div>
          ))}
        </div>

        {/* Scrollable Blog Posts — tablet/desktop only, unchanged */}
        <div className="relative -mx-6 hidden md:block">
          {/* Scroll container */}
          <div 
            ref={scrollContainerRef}
            className="flex overflow-x-scroll gap-6 px-6 pb-4 scrollbar-hide scroll-smooth cursor-grab select-none"
            style={{ 
              scrollbarWidth: 'none',
              msOverflowStyle: 'none'
            }}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {blogPosts.map((post, index) => (
              <div 
                key={post.id} 
                className="group cursor-pointer flex-shrink-0 pointer-events-none"
                style={{ width: '320px' }}
              >
                <div className="bg-gray-200 h-48 rounded-lg mb-4 overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400"></div>
                </div>
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-red-500 transition-colors text-lg leading-tight">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-500 font-medium">{post.date}</p>
              </div>
            ))}
          </div>



        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default GalbyBlogSection;