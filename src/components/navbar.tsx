"use client";
import React, { useState, useEffect, useRef } from 'react';
import { LayoutDashboard, User, Menu, X, ChevronDown, Settings, LogOut, Search, ShoppingBag, Heart, Package, MapPin, Users, Truck } from 'lucide-react';

interface NavLink {
  label: string | React.ReactNode;
  href: string;
  key: string;
  icon?: string;
  hasDropdown?: boolean;
  hasMarqueDropdown?: boolean;
}

const MARQUE_CARDS = [
  { label: 'NOTRE HISTOIRE',    href: '/histoire',   img: '/img/histoire_link.png'   },
  { label: 'NOTRE PHILOSOPHIE', href: '/philosophie', img: '/img/philosophie_link.png'},
  { label: 'NOTRE ADN',         href: '/adn',        img: '/img/adn_link.jpg'        },
  { label: 'NOTRE CIBLE',       href: '/cible',      img: '/img/cible_link.png'      },
  { label: 'NOTRE PROMESSE',    href: '/promesse',   img: '/img/promesse_link.jpg'   },
  { label: 'LA SUISSE',         href: '/suisse',     img: '/img/suisse_link.jpg'     },
];

const NAV_LINKS: NavLink[] = [
  { label: 'HOME',                  href: '/',            key: 'HOME'       },
  { label: 'LA MARQUE',             href: '/marque',      key: 'LA MARQUE', hasMarqueDropdown: true },
  {
    label: <>MICROBIOME-<span className="text-red-500">TECH</span></> as React.ReactNode,
    href: '/technologie',
    key: 'DERMATECH',
  },
  { label: 'VOTRE PEAU',            href: '/peau',  key: 'VOTRE PEAU' },
  { label: 'NOS GAMMES',            href: '#',      key: 'NOS GAMMES', hasDropdown: true },
  { label: 'TÉMOIGNAGES',           href: '/', key: 'TÉMOIGNAGES' },
  { label: 'NOS OFFRES',            href: '/hydraskin',      key: 'NOS OFFRES'  },
];

// Repeated phrase used inside the scrolling shipping announcement bar
const ShippingPhrase = () => (
  <span className="flex items-center shrink-0">
    <span className="text-xs font-medium tracking-wide mx-6 whitespace-nowrap">
      <span className="font-bold">LIVRAISON GRATUITE</span> À PARTIR DE 200DH CASABLANCA ET 300DH HORS CASABLANCA
    </span>
    <Truck className="w-5 h-5 mx-6 shrink-0" />
  </span>
);

const Navbar = () => {
  const [isMenuOpen,            setIsMenuOpen]            = useState(false);
  const [activeDropdown,        setActiveDropdown]        = useState<string | null>(null);
  const [activeNav,             setActiveNav]             = useState('HOME');
  const [navBottom,             setNavBottom]             = useState(112);

  const navRef             = useRef<HTMLElement>(null);



  /* ── close mobile menu on desktop resize ── */
  useEffect(() => {
    const handler = () => { if (window.innerWidth >= 1024) setIsMenuOpen(false); };
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  /* ── track nav bottom for fixed mega-dropdown ── */
  useEffect(() => {
    const update = () => {
      if (navRef.current) {
        setNavBottom(navRef.current.getBoundingClientRect().bottom);
      }
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  /* ── handlers ── */

  const toggleDropdown = (key: string) =>
    setActiveDropdown(prev => (prev === key ? null : key));

  const go = (path: string) => { window.location.href = path; };

  /* ── shared link class ── */
  const linkCls = (key: string) =>
    `flex items-center gap-1 px-3 xl:px-4 py-3 text-[13px] xl:text-[13.5px] font-semibold tracking-wide transition-colors whitespace-nowrap border-b-2
    ${activeNav === key
      ? 'text-black border-gray-700'
      : 'text-gray-700 hover:text-red-500 border-transparent'}`;

  return (
    <div className="w-full font-montserrat ">

      {/* ══════════════════════════════════════════
          ANNOUNCEMENT / SHIPPING BAR
      ══════════════════════════════════════════ */}
      <style>{`
        @keyframes navbar-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .navbar-marquee-track {
          animation: navbar-marquee 22s linear infinite;
        }
      `}</style>
      <div className="bg-[#54646E] text-white overflow-hidden">
        {/* Desktop: scrolling marquee with truck icons */}
        <div className="hidden lg:flex py-2.5">
          <div className="flex navbar-marquee-track">
            <ShippingPhrase /><ShippingPhrase /><ShippingPhrase /><ShippingPhrase />
            <ShippingPhrase /><ShippingPhrase /><ShippingPhrase /><ShippingPhrase />
          </div>
        </div>
        {/* Mobile: simple centered line, no scroll */}
        <div className="lg:hidden text-center py-2 px-3 text-[11px] leading-snug">
          <span className="font-bold">Livraison gratuite</span> à partir de 200DH Casablanca et 300DH hors Casablanca
        </div>
      </div>

      {/* ══════════════════════════════════════════
          TOP BAR
      ══════════════════════════════════════════ */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-[72px]">

            {/* Left: search + community (desktop) / cart + wishlist (mobile) */}
            <div className="flex items-center gap-6 flex-1">
              <div className="relative hidden lg:flex items-center">
                <input
                  type="text"
                  placeholder="recherche"
                  className="w-40 xl:w-52 pl-3 pr-8 py-1.5 border border-gray-200 rounded-full text-sm text-gray-500
                             focus:outline-none focus:ring-1 focus:ring-red-400 focus:border-transparent placeholder:text-gray-400"
                />
                <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              </div>
              <a href="/community" className="hidden lg:flex items-center gap-1.5 text-sm text-gray-600 hover:text-red-500 transition-colors">
                <Users className="w-4 h-4 text-gray-500" />
                <span>Galby Community</span>
              </a>

              {/* Mobile-only: cart + wishlist on the left */}
              <div className="flex lg:hidden items-center gap-4">
                <a href="/" className="relative">
                  <ShoppingBag className="w-6 h-6 text-gray-700" />
                </a>
                <button onClick={() => go('/wishlist')} className="relative">
                  <Heart className="w-6 h-6 text-gray-700" />
                </button>
              </div>
            </div>

            {/* Center: logo */}
            <div className="flex-shrink-0 flex justify-center flex-1 lg:flex-none">
              <a href="/">
                <img src="/img/Logo_Galby.png" alt="Galby" className="h-10 lg:h-14 w-auto" />
              </a>
            </div>

            {/* Right: icons + points de ventes (desktop) / search + hamburger (mobile) */}
            <div className="flex items-center gap-4 lg:gap-5 flex-1 justify-end">

              {/* Cart - desktop only (mobile version moved to the left group) */}
              <a href="/" className="relative hidden lg:flex">
                <ShoppingBag className="w-5 h-5 lg:w-[22px] lg:h-[22px] text-gray-600 hover:text-red-500 transition-colors" />
              </a>

              {/* Wishlist - desktop only (mobile version moved to the left group) */}
              <button onClick={() => go('/wishlist')} className="relative hidden lg:flex">
                <Heart className="w-5 h-5 lg:w-[22px] lg:h-[22px] text-gray-600 hover:text-red-500 transition-colors" />
              </button>

              {/* User - desktop only */}
              <button className="hidden lg:flex">
                <User className="w-5 h-5 lg:w-[22px] lg:h-[22px] text-gray-600 hover:text-red-500 transition-colors" />
              </button>

              {/* Points de ventes */}
              <a href="/pos"
                className="hidden lg:flex items-center gap-1.5 text-sm text-gray-600 hover:text-red-500 transition-colors whitespace-nowrap">
                <MapPin className="w-4 h-4 text-gray-500" />
                <span>Points de ventes</span>
              </a>

              {/* Mobile-only: search icon trigger */}
              <button onClick={() => setIsMenuOpen(true)} className="lg:hidden bg-gray-100 rounded-md p-2">
                <Search className="w-4 h-4 text-gray-600" />
              </button>

              {/* Mobile hamburger */}
              <button className="lg:hidden p-1" onClick={() => setIsMenuOpen(v => !v)}>
                {isMenuOpen ? <X className="w-6 h-6 text-red-400" /> : <Menu className="w-6 h-6 text-red-400" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          BOTTOM NAV BAR
      ══════════════════════════════════════════ */}
      <nav ref={navRef} className="bg-gray-50 border-b border-gray-100 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">

          {/* ── Desktop nav ── */}
          <div className="hidden lg:flex items-center justify-center">

            {NAV_LINKS.map(({ label, href, key, icon, hasDropdown, hasMarqueDropdown }) => (
              <div key={key} className="relative group">

                {/* ── LA MARQUE: hover mega-dropdown ── */}
                {hasMarqueDropdown ? (
                  <>
                    <a href={href} onClick={() => setActiveNav(key)} className={linkCls(key)}>
                      {label}
                      <ChevronDown size={12} className="ml-0.5 transition-transform group-hover:rotate-180" />
                    </a>

                    {/* Full-viewport-width panel, position driven by JS-measured navBottom */}
                    <div
                      className="fixed left-0 w-screen bg-white shadow-2xl border-t-2 border-red-500 z-[100]
                                 opacity-0 invisible translate-y-1
                                 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0
                                 transition-all duration-200 ease-out
                                 pointer-events-none group-hover:pointer-events-auto"
                      style={{ top: navBottom }}
                    >
                      <div className="max-w-7xl mx-auto px-8 py-8">

                        <a href="/synergie" className="block text-center hover:opacity-80 transition-opacity">
                          <img src="/img/synergie_logo.png" alt="synergie" className="w-150 h-24 mb-10 mx-auto" />
                        </a>
                        <div className="grid grid-cols-6 gap-6">
                          {MARQUE_CARDS.map(({ label: cardLabel, href: cardHref, img }) => (
                            <a key={cardLabel} href={cardHref} className="group/card block">
                              <div className="overflow-hidden rounded-sm bg-gray-100 aspect-[4/3]">
                                <img
                                  src={img}
                                  alt={cardLabel}
                                  className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-300"
                                  onError={(e) => {
                                    (e.currentTarget as HTMLImageElement).src =
                                      `https://placehold.co/300x220/f3f4f6/9ca3af?text=${encodeURIComponent(cardLabel)}`;
                                  }}
                                />
                              </div>
                              <div className="mt-3">
                                <p className="text-xs font-bold text-gray-900 group-hover/card:text-red-500 transition-colors tracking-wider uppercase">
                                  {cardLabel}
                                </p>
                                <p className="text-xs text-gray-700 font-medium mt-1">voir plus</p>
                              </div>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>

                ) : hasDropdown ? (
                  /* ── NOS GAMMES: click dropdown ── */
                  <>
                    <button onClick={() => toggleDropdown(key)} className={linkCls(key)}>
                      {label}
                      <ChevronDown size={12} className={`ml-0.5 transition-transform ${activeDropdown === key ? 'rotate-180' : ''}`} />
                    </button>
                    {activeDropdown === key && (
                      <div className="absolute top-full left-0 mt-0 w-48 bg-white rounded-lg shadow-lg border border-gray-100 z-50 py-1">
                        <a href="/uniskin"   className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-red-500">UNISKIN</a>
                        <a href="/hydraskin" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-red-500">HYDRASKIN</a>
                        <a href="/matiskin"  className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-red-500">MATISKIN</a>
                      </div>
                    )}
                  </>

                ) : (
                  /* ── Regular link ── */
                  <a href={href} onClick={() => setActiveNav(key)} className={linkCls(key)}>
                    {label}
                    {icon && <span className="text-xs ml-0.5">{icon}</span>}
                  </a>
                )}
              </div>
            ))}

            {/* Skin Test */}
            <a href="/peau" onClick={() => setActiveNav('SKIN TEST')} className={linkCls('SKIN TEST')}>
              <img src="/img/face_scan.png" alt="skin_test" className="w-4 h-4 md:w-5 md:h-5" /><span>SKIN TEST</span>
            </a>

            {/* Catalogue */}
            <a href="./CatalogueGALBY1.pdf"  target="_blank" rel="noopener noreferrer" onClick={() => setActiveNav('CATALOGUE')} className={linkCls('CATALOGUE')}>
              <img src="/img/catalogue.png" alt="cat" className="w-4 h-4 md:w-5 md:h-5" /><span>CATALOGUE</span>
            </a>
          </div>

          {/* ── Mobile menu ── */}
          {isMenuOpen && (
            <div className="lg:hidden py-3 border-t border-gray-100">
              {/* Mobile search */}
              <div className="mb-3 px-1">
                <div className="relative">
                  <input type="text" placeholder="Rechercher des produits"
                    className="w-full pl-4 pr-9 py-2 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-1 focus:ring-red-400" />
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
              </div>

              <div className="flex items-center justify-center gap-5 mb-3 py-2 border-b border-gray-100">
                <a href="/cart" className="relative">
                  <ShoppingBag className="w-6 h-6 text-gray-600" />
                </a>
                <button onClick={() => go('/wishlist')} className="relative">
                  <Heart className="w-6 h-6 text-gray-600" />
                </button>
                <button><User className="w-6 h-6 text-gray-600" /></button>
                <a href="/pos"><MapPin className="w-5 h-5 text-gray-600" /></a>
              </div>

              {/* Mobile links */}
              <div className="flex flex-col">
                {[...NAV_LINKS,
                  { label: 'SKIN TEST', href: '/peau', key: 'SKIN TEST' },
                  { label: 'CATALOGUE', href: '#', key: 'CATALOGUE' },
                ].map(({ label, href, key }) => (
                  <a key={key} href={href}
                    className="px-2 py-2.5 text-sm font-semibold text-gray-700 hover:text-red-500 border-b border-gray-50 transition-colors">
                    {label}
                  </a>
                ))}

              </div>
            </div>
          )}
        </div>
      </nav>


    </div>
  );
};

export default Navbar;