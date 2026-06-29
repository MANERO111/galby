import React from 'react';
import Image from 'next/image';

export default function MicrobiomePillarSection() {
  return (
    <section className="w-full bg-white font-montserrat antialiased py-6 md:py-12 px-4 sm:px-6 text-[#111111] md:pb-50">
      <div className="max-w-[95%] md:max-w-[85%] mx-auto">
        
        {/* Pillar 2 Split Section Grid Layout */}
        {/* MOBILE: gap tightened, items reordered so heading → image → text box (matches reference). Desktop (md+) untouched via md:order-none + original classes restored at md:. */}
        <div className="grid grid-cols-1 md:grid-cols-12 md:gap-8 items-stretch">

          {/* Mobile-only heading shown above the image. Hidden at md+ where the original heading (inside the left column below) takes over untouched. */}
          <h3 className="order-1 md:hidden text-center text-[14px] font-bold uppercase tracking-wide text-gray-900 leading-snug">
            2 — La Technologie Microbiome-<span className="text-[#E52321]">Tech™</span> Suisse
          </h3>

          {/* Left Column: Content Container & Text Box */}
          <div className="order-3 md:order-none md:col-span-7 flex flex-col justify-between">
            
            {/* Main Title Heading — desktop only now, mobile uses the h3 above instead */}
            <div className="hidden md:block mb-6">
              <h3 className="text-2xl sm:text-3xl md:text-[50px] font-light tracking-wide text-gray-900 leading-tight">
                2 — <span className="font-bold tracking-normal uppercase">La Technologie<br />Microbiome-<span className="text-[#E52321]">Tech™</span> Suisse</span>
              </h3>
            </div>

            {/* Pink Content Box Layout Panel */}
            <div className="bg-[#FFF4F4] md:rounded-xl p-6 sm:p-8 flex-grow flex flex-col justify-center text-gray-900 text-[10px] sm:text-[22px] md:leading-relaxed text-center md:text-left">
              
              <div className="md:space-y-4 space-y-1">
                <p>
                  La peau possède son propre microbiome, tout comme l&apos;intestin.
                </p>
                <p>
                  Il s&apos;agit d&apos;un écosystème vivant composé de millions de micro-organismes bénéfiques (bactéries, champignons, enzymes) qui jouent un rôle essentiel dans la santé cutanée.
                </p>
                <p className="text-gray-700">
                  Invisible mais fondamental, ce microbiome :
                </p>

                {/* Checklist block */}
                <div className="md:space-y-2 space-y-1 pl-0 md:pl-1 md:pb-2 text-[11px] sm:text-[22px] text-gray-900 font-medium">
                  <div className="flex items-center justify-center md:justify-start gap-2.5">
                    <CheckIcon /> <span>Protège la peau</span>
                  </div>
                  <div className="flex items-center justify-center md:justify-start gap-2.5">
                    <CheckIcon /> <span>Équilibre ses fonctions naturelles</span>
                  </div>
                  <div className="flex items-center justify-center md:justify-start gap-2.5">
                    <CheckIcon /> <span>Participe à sa régénération quotidienne</span>
                  </div>
                </div>

                <p className="text-gray-900 md:pt-1">
                  Les laboratoires partenaires de Galby Dermatech ont développé une technologie exclusive :
                </p>

                {/* Tech Branding Display Block */}
                <div className="md:pt-2 md:pb-2">
                  <h4 className="text-3xl sm:text-3xl md:text-[65px] font-bold text-black tracking-tight md:mb-3">
                    Microbiome-<span className="text-[#E52321]">Tech</span>™
                  </h4>
                  
                  {/* Swiss Badge Innovation Tag */}
                  <div className="flex items-start justify-center md:justify-start mt-3 gap-3">
                    {/* Inline Pure Tailwind Swiss Flag */}
                    <div className="w-9 h-6 md:w-20 md:h-10 bg-[#E52321] relative flex items-center justify-center shrink-0 mt-1 md:mt-2 shadow-sm">
                      <div className="bg-white absolute w-4.5 h-1"></div>
                      <div className="bg-white absolute w-1 h-3.5"></div>
                    </div>
                    <p className="text-[13px] sm:text-[22px] leading-tight text-gray-900 text-left">
                      <span className="font-bold">Développée en Suisse</span>, une innovation <br /> brevetée en biotechnologie cutanée.
                    </p>
                  </div>
                </div>

                <p className="md:pt-2 text-[10px] sm:text-[22px]">
                  Cette technologie agit en rééquibrant le microbiome de la peau grâce à des formules intelligentes associant :
                </p>

                {/* Bullet list */}
                <ul className="space-y-1 pl-0 md:pl-4 list-none text-gray-900 text-[9px] sm:text-[22px] flex flex-col items-center md:block">
                  <li className="relative before:content-['•'] before:absolute before:-left-3.5 before:text-gray-400">
                    <span className="font-light">prébiotiques, qui nourrissent les bonnes bactéries cutanées</span>
                  </li>
                  <li className="relative before:content-['•'] before:absolute before:-left-3.5 before:text-gray-400">
                    <span className="font-light">postbiotiques, qui renforcent les mécanismes naturels de protection de la peau</span>
                  </li>
                </ul>
              </div>

            </div>

          </div>

          {/* Right Column: Dark Blue Cellular Graphic */}
          <div className="order-2 md:order-none md:col-span-5 relative aspect-[2/1] min-h-[140px] md:aspect-auto md:min-h-[380px] md:rounded-xl overflow-hidden shadow-sm">
            <Image 
              src="/img/suiss_tech.png"
              alt="Microscopic deep blue biological microbiome texture"
              fill
              className=" object-cover"
              sizes="(max-w-768px) 100vw, 40vw"
            />
          </div>

        </div>

      </div>
    </section>
  );
}

// Minimal reusable SVG check indicator icon matching the checklist styling
function CheckIcon() {
  return (
    <svg className="w-4 h-4 text-gray-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  );
}