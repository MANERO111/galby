import Image from 'next/image';

export default function SkinAISection() {
  return (
    <section className="w-full bg-white px-6 py-16 md:px-12 lg:px-24 font-montserrat text-gray-900 select-none md:pb-40">
      <div className="max-w-[90%] mx-auto flex flex-col items-center">
        
        {/* HEADER AREA WITH DECORATIVE GRAPHIC */}
        <div className="relative w-full flex flex-col items-center justify-center text-center mb-4 py-4 md:py-8">
          {/* Soft pink background graphic shape */}
          <div className="absolute inset-0 flex items-center w-[100px] h-[100px] md:w-[180px] md:h-[180px] justify-center pointer-events-none z-0 overflow-visible mx-auto">
            <Image src="/img/vector1.png" alt="" fill />
          </div>

          {/* Typography on top of the shape */}
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black tracking-widest text-gray-950 uppercase mb-2">
              SKIN AI
            </h2>
            <p className="text-lg md:text-3xl font-light text-gray-900 tracking-wide">
              Votre diagnostic de peau intelligent
            </p>
          </div>
        </div>

        {/* CONTENT SPLIT: DIAGNOSTIC TECH BANNER */}
        <div className="w-full grid grid-cols-1 md:grid-cols-9 gap-8 md:gap-12 items-center">
          
          {/* Left Side: Scanning Face Graphic */}
          <div className="md:col-span-4 w-full relative rounded-sm overflow-hidden h-40 md:h-65 shadow-sm">
            <Image
              src="/img/skinAi.png" // Replace with your actual filename in the public folder
              alt="Skin AI smart facial analysis scanning"
              fill
              className="object-cover"
            />
          </div>

          {/* Right Side: Copywriting details */}
          <div className="md:col-span-5 flex flex-col justify-center text-gray-800 text-xs text-center md:text-left md:text-2xl leading-relaxed space-y-6 font-light">
            <p>
              Parce qu’aucune peau ne se ressemble, nous avons créé <span className="font-semibold text-gray-950"> <br className='hidden md:block' /> SKIN AI</span>, notre outil de diagnostic cutané intelligent. 
            </p>
            <p>
              En quelques étapes simples, <strong className="font-bold text-gray-950">cette technologie analyse <br className='hidden md:block' /> votre peau</strong>, identifie ses besoins spécifiques et vous <br className='hidden md:block' /> oriente vers les soins les plus adaptés à votre profil <br className='hidden md:block' /> cutané.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}