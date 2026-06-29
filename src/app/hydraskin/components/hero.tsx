import Image from 'next/image';

export default function HeroSection() {
  return (
    <div className="w-full md:max-w-[90%] mx-auto font-montserrat text-slate-800  ">
      
      {/* --- TOP HERO BANNER --- */}
      <div className="relative w-[95%] md:w-full min-h-[150px] md:min-h-[450px] sm:px-6 rounded-lg md:rounded-2xl overflow-hidden bg-cover bg-center flex items-center px-6 md:px-12 py-8 mx-auto"
        style={{
          backgroundImage: "url(./img/hydra_hero.png)",
        }}
      >
        {/* Text Content Container */}
        <div className="max-w-2xl z-10 text-white uppercase tracking-wide">
          <p className="text-sm md:text-base font-medium opacity-90 mb-2">
            Peau Sèche
          </p>
          <h1 className="text-xl md:text-5xl font-bold leading-tight">
            Retrouver confort, <br />
            souplesse et éclat
          </h1>
        </div>
      </div>

      {/* --- BOTTOM DESCRIPTION SECTION --- */}
      {/* Changed from "grid-cols-1 md:grid-cols-2" to "grid-cols-2" to stay side-by-side on mobile */}
      <div className="grid w-[95%] md:w-full md:grid-cols-2 grid-cols-3 gap-4 items-center mt-6   mx-auto rounded-2xl">
        
        {/* Left Side: Skin Concern PNG */}
        {/* Changed h-[250px] to aspect-[4/3] to scale dynamically with the 2-column mobile grid */}
        <div className="col-span-1 relative w-full h-[150px] md:h-[400px] bg-gray-50 md:rounded-2xl overflow-hidden">
          <Image
            src="/img/hSecondP.png" 
            alt="Skin dryness and redness illustration"
            fill
            className="object-cover  "
            priority
          />
        </div>

        {/* Right Side: Informative Text */}
        {/* Removed md:h-[400px] absolute height on mobile so text fits perfectly next to the image */}
        <div className="col-span-2 md:col-span-1 flex flex-col justify-center space-y-2 md:space-y-4 md:h-[400px] pl-2 md:pl-6 bg-gray-50 text-slate-900 leading-relaxed rounded-2xl">
          {/* Scaled down text size slightly for small mobile columns while keeping your desktop sizes */}
          <p className="text-xs sm:text-base md:text-2xl font-semibold text-slate-900 max-w-2xl">
            La peau sèche est une peau qui manque d’eau et de lipides.
          </p>
          
          <p className="text-[9px] sm:text-sm md:text-2xl max-md:text-justify">
            Elle tire, s'irrite facilement et perd son éclat naturel. <br className='max-md:hidden block' /> 
            Sous l'effet du froid, du stress ou du soleil, sa barrière <br className='max-md:hidden block' />
            protectrice s'affaiblit, laissant apparaître des zones de <br className='max-md:hidden block' />
            sécheresse, des rougeurs et une sensation d'inconfort <br className='max-md:hidden block' />
            permanent.
          </p>
        </div>

      </div>

    </div>
  );
}