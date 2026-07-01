'use client';
import React, { useState, useEffect, useRef } from 'react';
import { ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react';

const ProductsShowcase = () => {
  // Updated with the actual products from the HYDRASKIN range in the image
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'CRÈME HYDRANTE',
      description: 'Offre une protection élargie spectre tout en hydratant votre peau de manière invisible.',
      price: 250.00,
      stock_quantity: 10,
      category_id: 3, // HYDRASKIN
      image_url: 'img/hydraskin_product1.png'
    },
    {
      id: 2,
      name: 'CRÈME SOLAIRE INVISIBLE SPF 50+',
      description: 'Apaise les inconforts et laisse la peau irrésistiblement douce en s\'harmonisant parfaitement avec son équilibre naturelle.',
      price: 250.00,
      stock_quantity: 15,
      category_id: 3, // HYDRASKIN
      image_url: 'img/hydraskin_product2.png'
    },
    {
      id: 3,
      name: 'CRÈME CONTOUR DES YEUX 3 EN 1',
      description: 'Réduit l\'apparence des cernes, des rides et des poches, offrant ainsi un regard lumineux et rajeuni.',
      price: 250.00,
      stock_quantity: 5,
      category_id: 3, // HYDRASKIN
      image_url: 'img/hydraskin_product3.png'
    }
  ]);
  
  const [filteredProducts, setFilteredProducts] = useState<typeof products>([]);
  const [activeCategory, setActiveCategory] = useState('HYDRASKIN'); // Defaulting to HYDRASKIN as pictured
  const [addingToCart, setAddingToCart] = useState<{ [key: number]: boolean }>({});
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (products.length > 0) {
      const filtered = products.filter(product => {
        const categoryMap = {
          'UNISKIN': 1,
          'MATISKIN': 2,
          'HYDRASKIN': 3
        };
        return product.category_id === categoryMap[activeCategory as keyof typeof categoryMap];
      });
      setFilteredProducts(filtered);
    }
  }, [products, activeCategory]);

  const categories = ['HYDRASKIN', 'MATISKIN', 'UNISKIN']; // Ordered as shown in image

  const formatPrice = (price: string | number) => {
    return `${parseFloat(price as string).toFixed(2)} DH`;
  };

  const handleAddToCart = async (product: typeof products[0]) => {
    setAddingToCart(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      alert('Produit ajouté au panier');
      setAddingToCart(prev => ({ ...prev, [product.id]: false }));
    }, 500);
  };

  const handleTouchStart = (e: any) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
    setIsDragging(true);
  };

  const handleTouchMove = (e: any) => {
    if (!isDragging) return;
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) {
      setIsDragging(false);
      return;
    }
    const distance = touchStart - touchEnd;
    if (distance > 50) scrollRight();
    else if (distance < -50) scrollLeft();
    setIsDragging(false);
  };

  const handleMouseDown = (e: any) => {
    setTouchStart(e.clientX);
    setIsDragging(true);
  };

  const handleMouseMove = (e: any) => {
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
    if (distance > 50) scrollRight();
    else if (distance < -50) scrollLeft();
    setIsDragging(false);
    setTouchStart(null);
    setTouchEnd(null);
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const cardWidth = (scrollContainerRef.current.children[0] as HTMLElement)?.offsetWidth || 288;
      scrollContainerRef.current.scrollBy({ left: -(cardWidth + 24), behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const cardWidth = (scrollContainerRef.current.children[0] as HTMLElement)?.offsetWidth || 288;
      scrollContainerRef.current.scrollBy({ left: cardWidth + 24, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#E2FAFF] min-h-[70vh] w-full flex flex-col md:flex-row select-none overflow-x-hidden font-montserrat">
      
      {/* Top Section - Full Width Hero Image */}
      <div className="md:w-[30%] w-full relative md:bg-[#C4E8F0] h-[45vh]  min-h-[320px] max-h-[400px] md:h-screen md:max-h-[1000px]">
        <img 
          src="img/products_lpic.png" 
          alt="Woman applying skincare product"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Bottom Section - Navigation Tabs and Carousel */}
      <div className="flex-1 py-8 px-4 flex flex-col justify-between max-w-7xl mx-auto w-full">
        
        {/* Category Navigation Bar */}
        <div className="flex justify-center items-center space-x-8 md:space-x-12 mb-8 border-b border-transparent">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`text-sm md:text-base tracking-[0.2em] font-medium transition-all duration-300 pb-2 ${
                activeCategory === category
                  ? 'text-black font-bold border-b-[2px] border-black scale-105'
                  : 'text-gray-400 hover:text-black/70'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Carousel Window with Absolute Arrows */}
        <div className="relative px-8 flex items-center justify-center flex-1">
          
          {/* Left Navigation Arrow Button */}
          <button 
            onClick={scrollLeft}
            className="absolute left-0 z-10 p-2 bg-black/5 hover:bg-black/10 rounded-full text-black/70 transition"
          >
            <ChevronLeft className="w-5 h-5 stroke-[1.5]" />
          </button>

          {/* Core Horizontal Scroll Loop Wrapper */}
          <div
            ref={scrollContainerRef}
            className="flex gap-3 md:gap-6 overflow-x-auto scrollbar-hide  py-4 w-full justify-start md:justify-center items-stretch snap-x snap-mandatory cursor-grab active:cursor-grabbing"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <div 
                  key={product.id} 
                  className="snap-start flex-shrink-0 w-[150px] md:w-[300px] flex flex-col justify-between items-center text-center"
                >
                  {/* Product Artwork Frame */}
                  <div className="w-full aspect-[2/3] max-h-[230px] md:max-h-[480px] bg-transparent relative flex items-center justify-center mb-4">
                    {product.image_url ? (
                      <img 
                        src={product.image_url} 
                        alt={product.name}
                        className="max-w-full max-h-full object-contain pointer-events-none drop-shadow-sm"
                        draggable={false}
                      />
                    ) : (
                      <div className="w-20 h-28 bg-white/40 rounded flex items-center justify-center">
                        <span className="text-black/40 text-xs font-semibold tracking-wider">Gelby</span>
                      </div>
                    )}
                  </div>

                  {/* Metadata and Details */}
                  <div className="w-full flex flex-col flex-1 items-center justify-between">
                    <div>
                      <h3 className="font-bold text-black text-[7px] md:text-sm tracking-wider mb-1 md:mb-2 leading-tight uppercase">
                        {product.name}
                      </h3>
                      
                      <p className="text-black/70 text-[7px] md:text-xs leading-relaxed md:mb-3 line-clamp-3 px-1 max-w-[250px] mx-auto font-light">
                        {product.description}
                      </p>
                    </div>
                    
                    <div className="w-full">
                      <div className="md:mb-3">
                        <span className="text-[10px] md:text-base font-bold text-black tracking-wide">
                          {formatPrice(product.price)}
                        </span>
                      </div>
                      
                      {/* Stylized Action Button matching the Image */}
                      <button 
                        className="w-full bg-transparent border border-black/80 hover:bg-black hover:text-white px-4 py-2 text-[6px] md:text-[11px] font-medium text-black tracking-widest transition-all duration-300 flex items-center justify-center space-x-2 uppercase"
                        disabled={product.stock_quantity === 0 || addingToCart[product.id]}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToCart(product);
                        }}
                      >
                        <ShoppingCart className="w-3.5 h-3.5 stroke-[1.5]" />
                        <span>
                          {addingToCart[product.id] ? 'Ajout...' : 'Ajouter au panier'}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="w-full text-center py-12">
                <p className="text-black/50 text-sm tracking-wide">
                  Aucun produit disponible dans cette catégorie.
                </p>
              </div>
            )}
          </div>

          {/* Right Navigation Arrow Button */}
          <button 
            onClick={scrollRight}
            className="absolute right-0 z-10 p-2 bg-black/5 hover:bg-black/10 rounded-full text-black/70 transition"
          >
            <ChevronRight className="w-5 h-5 stroke-[1.5]" />
          </button>

        </div>
      </div>
      
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default ProductsShowcase;