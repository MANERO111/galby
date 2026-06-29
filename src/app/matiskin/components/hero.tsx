
import Image from 'next/image';

export default function HeroSection() {
  return (
    <div className="w-full md:max-w-[90%] mx-auto font-montserrat text-slate-800  ">
      
      {/* --- TOP HERO BANNER --- */}
      {/* Replace 'bg-pool-placeholder' with your actual background image logic or class */}
      <div className="relative w-[95%] md:w-full min-h-[150px] md:min-h-[450px] sm:px-6 rounded-lg md:rounded-2xl overflow-hidden bg-cover bg-center flex items-center px-6 md:px-12 py-8 mx-auto"
        style={{
          backgroundImage: "url(./img/matiskin_hero.png)",
        }}
      >
        
        {/* Text Content Container */}
        <div className="max-w-2xl z-10 text-white uppercase tracking-wide">
          <p className="text-sm md:text-base font-medium opacity-90 mb-2">
            Peau grasse
          </p>
          <h1 className="text-xl md:text-5xl font-semibold leading-tight">
            Rééquilibrer, <br /> matifier,
            respirer
          </h1>
        </div>

        {/* Product Positioning Overlay (Bottom Right) */}
        {/* <div className="absolute bottom-4 right-4 md:bottom-8 md:right-12 flex items-end gap-2 md:gap-4 max-w-[40%] md:max-w-xs"> */}
          {/* You can insert your product png bundle image here if needed, or leave it baked in your bg pic */}
        {/* </div> */}
      </div>

      {/* --- BOTTOM DESCRIPTION SECTION --- */}
      <div className="grid w-[95%] md:w-full md:grid-cols-2 grid-cols-3 gap-4 items-center mt-6   mx-auto rounded-2xl">
        
        {/* Left Side: Skin Concern PNG */}
        <div className="col-span-1 relative w-full h-[150px] md:h-[400px] bg-gray-50 md:rounded-2xl overflow-hidden">
          <Image
            src="/img/mSecondP.png" // Update with your actual PNG path
            alt="Skin dryness and redness illustration"
            fill
            className="object-cover "
            priority
          />
        </div>

        {/* Right Side: Informative Text */}
        <div className="col-span-2 md:col-span-1 flex flex-col justify-center space-y-2 md:space-y-4 md:h-[400px] pl-2 md:pl-6 bg-gray-50 text-slate-900 leading-relaxed rounded-2xl">
          <p className="text-xs sm:text-base md:text-2xl font-semibold text-slate-900 max-w-2xl">
            La peau grasse se caractérise par une surproduction <br className='max-md:hidden block' /> de sébum, des pores visibles et un aspect brillant, <br className='max-md:hidden block' /> surtout sur la zone T.
          </p>
          
          <p className="text-[9px] sm:text-sm md:text-2xl max-md:text-justify">
            Souvent sujette aux imperfections, elle a besoin d’un <br className='max-md:hidden block' />
            équilibre délicat : réguler sans assécher, purifier tout<br className='max-md:hidden block' />
             en préservant la barrière cutanée
          </p>
        </div>

      </div>

    </div>
  );
}