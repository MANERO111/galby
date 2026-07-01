import React from 'react';
import { Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <div className="relative font-montserrat">

      {/* MOBILE: banner padding/text/button scaled down to fit a phone width. Desktop (md+) restored to the original sizes. */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[85%] bg-[#DA2D27] rounded-lg px-5 py-6 md:px-8 md:py-12 text-center text-white z-10">
        <h2 className="text-lg sm:text-2xl md:text-5xl font-bold  md:mb-4">
          Un diagnostic précis pour votre peau
        </h2>
        <p className="text-[8px] md:text-sm mb-2 md:mb-8 opacity-90 text-gray-200">
          Grâce à notre test, identifiez vos besoins cutanés et trouvez les soins les plus adaptés.
        </p>
        <a href="/peau">
          <button className="bg-[#12141D] hover:bg-gray-800 text-white px-5 py-1 text-xs md:px-12 md:py-4  font-normal md:text-lg transition-colors duration-200">
            Analyser ma peau
          </button>
        </a>
      </div>

      {/* Main footer section */}
      {/* MOBILE: less top padding since the banner above it is now shorter. Desktop (md+) restored to pt-40. */}
      <footer className="bg-[#12141D] text-white pt-24 md:pt-40 pb-8">
        <div className="container mx-auto px-6">
          {/* MOBILE: 3-col grid so the logo/address row sits full-width on its own row, and Home/La Science/Newsletter share the row below it (matches reference). Desktop (md+) restored to the original 4-equal-col grid. */}
          <div className="grid grid-cols-3 md:grid-cols-4 gap-4 md:gap-8">
            {/* Logo and Address Column */}
            {/* MOBILE: logo and (address + socials) sit side by side in one row spanning all 3 cols; desktop (md+) restores the original single column with vertical spacing. */}
            <div className="col-span-3 md:col-span-1 flex flex-row items-start justify-between md:flex-col md:items-stretch md:justify-start md:space-y-6">
              <div className="flex items-center space-x-2">
                  <img src="/img/galby_footer.png" alt="" className="h-15 md:h-auto" />
              </div>
              <div className="flex flex-col items-end md:items-start space-y-2 md:space-y-6">
                <div className="text-gray-400 space-y-1 text-right md:text-left text-[9px] md:text-base">
                  <p>72 Rue Al Fourate, Résidence 2 palmiers</p>
                  <p>Casablanca - Maroc</p>
                </div>
                <div className="flex space-x-2 md:space-x-4">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center cursor-pointer transition-colors">
                    <Instagram size={14} className="md:!w-[18px] md:!h-[18px]" />
                  </div>
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center cursor-pointer transition-colors">
                    <Facebook size={14} className="md:!w-[18px] md:!h-[18px]" />
                  </div>
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center cursor-pointer transition-colors">
                    <Twitter size={14} className="md:!w-[18px] md:!h-[18px]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Home Column */}
            <div>
              <h3 className="text-[9px] md:text-lg font-semibold mb-3 md:mb-6">home</h3>
              <div className="space-y-2 md:space-y-4 text-gray-300 text-[9px] md:text-base">
                <a href="/uniskin" className="block hover:text-white transition-colors">UNISKIN</a>
                <a href="/hydraskin" className="block hover:text-white transition-colors">HYDRASKIN</a>
                <a href="/matiskin" className="block hover:text-white transition-colors">MATISKIN</a>
              </div>
            </div>

            {/* LA SCIENCE Column */}
            <div>
              <h3 className="text-[9px] md:text-lg font-semibold mb-3 md:mb-6">LA SCIENCE</h3>
              <div className="space-y-2 md:space-y-4 text-gray-300 text-[9px] md:text-base">
                <a href="/histoire" className="block hover:text-white transition-colors">A PROPOS</a>
                <a href="/synergie" className="block hover:text-white transition-colors">SYNERGIE</a>
                <a href="/technologie" className="block hover:text-white transition-colors">MICROBIOME-TECH</a>
                <a href="/peau" className="block hover:text-white transition-colors">VOTRE PEAU</a>
              </div>
            </div>

            {/* Newsletter Column */}
            <div className="col-span-3 md:col-span-1">
              <h3 className="text-xs md:text-lg font-semibold mb-3 md:mb-6">Abonnez-vous à la newsletter</h3>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Entrez l'adresse e-mail"
                  className="flex-1 px-3 py-2 text-xs md:px-4 md:py-3 md:text-base bg-white text-gray-900 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <button className="bg-red-500 hover:bg-red-600 px-3 py-2 text-xs md:px-6 md:py-3 md:text-base font-medium rounded-r-lg transition-colors duration-200">
                  Rejoindre
                </button>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-700 mt-8 md:mt-12 pt-4 md:pt-8 text-center text-gray-400 text-xs md:text-base">
            <p>Copyright © 2025 Galby.- Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;