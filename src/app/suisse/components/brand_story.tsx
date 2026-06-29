import React from 'react';
import Image from 'next/image';

export default function BrandStorySection() {
  return (
    <section className="w-full bg-white font-montserrat antialiased md:py-12 px-4 sm:px-6  ">
      <div className="max-w-7xl mx-auto flex flex-col gap-2">
        
        {/* Row 1: Left Image, Right Text Card */}
        <div className="grid gap-2 grid-cols-3 md:grid-cols-12 md:gap-6 items-stretch">
          {/* Left Image (Microscope) */}
          <div className="col-span-1 md:col-span-4 relative aspect-[3/2] sm:aspect-[3/4] md:aspect-auto max-h-[130px] md:min-h-[340px] rounded-lg md:rounded-xl overflow-hidden">
            <Image
              src="/img/suisse1.jpg"
              alt="Scientific research with microscope"
              fill
              className="object-cover"
              sizes="(max-w-768px) 100vw, 33vw"
            />
          </div>

          {/* Right Text Card with Soft Pink Background */}
          <div className="col-span-2 md:col-span-8 bg-[#fcf0f0] rounded-lg md:rounded-xl p-3 sm:p-6 md:p-12 flex flex-col justify-center items-center text-gray-800">
            <div className="max-w-md space-y-2 md:space-y-6 text-[9px] sm:text-[13px] md:text-[18px] leading-snug md:leading-relaxed tracking-wide font-normal">
              <p>
                La Suisse est mondialement reconnue pour son savoir-faire d&apos;excellence 
                et sa rigueur scientifique.
              </p>
              <p>
                Dans le domaine de la dermocosmétique, cette réputation se traduit par des formules 
                ultra-contrôlées, une traçabilité exemplaire et une éthique irréprochable.
              </p>
            </div>
          </div>
        </div>

        {/* Row 2: Left Text Card, Right Image */}
        <div className="grid grid-cols-3 gap-3 md:grid-cols-12 md:gap-6 items-stretch">
          {/* Left Text Card with Soft Pink Background */}
          <div className="col-span-2 md:col-span-7 bg-[#fcf0f0] rounded-lg md:rounded-xl p-3 sm:p-6 md:p-12 flex flex-col justify-center items-center text-gray-800">
            <div className="max-w-md text-[11px] sm:text-[13px] md:text-[18px] leading-snug md:leading-relaxed tracking-wide font-normal">
              <p>
                C&apos;est pour cela que Galby Dermatech a choisi de collaborer avec des laboratoires 
                suisses spécialisés, garants d&apos;une qualité à la fois pure, performante et respectueuse 
                de la peau.
              </p>
            </div>
          </div>

          {/* Right Image (Lab Team) */}
          <div className="col-span-1 md:col-span-5 relative aspect-[3/2] sm:aspect-[4/3] md:aspect-auto max-h-[130px] md:min-h-[340px] rounded-lg md:rounded-xl overflow-hidden">
            <Image
              src="/img/suisse2.png"
              alt="Galby Dermatech laboratory team"
              fill
              className="object-cover"
              sizes="(max-w-768px) 100vw, 42vw"
            />
          </div>
        </div>

      </div>
    </section>
  );
}