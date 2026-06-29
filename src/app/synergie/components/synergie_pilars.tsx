import React from 'react';
import Image from 'next/image';

export default function SynergyTwoPillarsSection() {
  return (
    <section className="w-full bg-white font-montserrat antialiased md:py-12 px-4 sm:px-6 text-[#111111] md:pb-50">
      <div className="max-w-[95%] md:max-w-[85%] mx-auto">
        
        {/* Top Feature Card Block */}
        <div className="bg-[#FFF4F4] rounded-xl p-8 md:p-10 text-center max-w-7xl mx-auto mb-16">
          <p className="text-gray-900 text-[11px] sm:text-[14px] md:text-[22px] font-normal tracking-wide md:mb-6">
            Notre approche scientifique repose sur une signature exclusive :
          </p>
          
          {/* Logo Container Area */}
          <div className="relative  max-w-4xl md:h-36 h-16 mx-auto md:mb-6">
            <Image 
              src="/img/synergie_logo.png"
              alt="La Synergie Dermatech Signature"
              fill
              className="object-contain"
            />
          </div>

          <div className="space-y-5 text-gray-900 text-[10px] sm:text-[22px] leading-relaxed max-w-7xl mx-auto">
            <p>
              Une architecture de soin avancée qui associe plusieurs dimensions d’efficacité pour offrir à la peau une réponse{" "}
              <span className="font-bold">complète, intelligente et respectueuse.</span>
            </p>
            <p className="text-gray-700">
              Contrairement aux soins classiques qui traitent un seul symptôme, la Synergie Dermatech agit simultanément sur plusieurs mécanismes biologiques de la peau.
            </p>
          </div>

          {/* Result Sub-block */}
          <div className="md:mt-6 pt-2">
            <p className="font-bold text-[15px] sm:text-[22px] text-gray-900 mb-1">
              Résultat :
            </p>
            <p className="text-gray-700 text-[10px] sm:text-[22px] font-light">
              des soins plus intelligents, plus performants et plus respectueux de l’équilibre cutané.
            </p>
          </div>
        </div>

        {/* Section Main Header Title */}
        <h2 className="text-center text-xl sm:text-2xl md:text-[40px] font-bold tracking-wide uppercase text-black mb-12">
          Une synergie scientifique en <span className='max-md:text-[#da2d27]'> <br className='max-md:block hidden'/> deux piliers</span> 
        </h2>

{/* Pillar 1 Split Section Grid Layout */}
{/* MOBILE: gap tightened, items reordered so heading → image → text box (matches reference). Desktop (md+) untouched via md:order-none + original classes restored at md:. */}
<div className="grid grid-cols-1 md:grid-cols-12  md:gap-8 items-stretch max-md:text-center">

  {/* Mobile-only heading shown above the image. Hidden at md+ where the original heading (inside the right column below) takes over untouched. */}
  <h3 className="order-1 md:hidden text-center text-[15px] font-bold uppercase tracking-wide text-gray-900 leading-snug">
    1 — Actifs Dermatologiques Ciblés
  </h3>

  {/* Left Column: Molecule Macro Graphic */}
  <div className="order-2 md:order-none md:col-span-5 relative aspect-[2/1] md:aspect-auto min-h-[140px] md:min-h-[320px]  md:rounded-xl overflow-hidden shadow-sm">
    <Image 
      src="/img/actifs.png"
      alt="Microscopic molecular cellular detail structure"
      fill
      className="object-cover"
      sizes="(max-w-768px) 100vw, 40vw"
    />
  </div>

  {/* Right Column: Dynamic Text Pillar Block Container */}
  <div className="order-3 md:order-none md:col-span-7 flex flex-col justify-between">
    
    {/* Main Pillar Header Title — desktop only now, mobile uses the h3 above instead */}
    <div className="hidden md:block mb-6">
      <h3 className="text-2xl sm:text-3xl md:text-[34px] font-light tracking-wide text-gray-900 leading-tight">
        1 — <span className="font-bold tracking-normal uppercase">Actifs<br />Dermatologiques Ciblés</span>
      </h3>
    </div>

    {/* Pink Content Box Layout Panel */}
    <div className="bg-[#FFF4F4] md:rounded-xl p-6 sm:p-8 flex-grow flex flex-col justify-center text-gray-800 text-[11px] sm:text-[22px] leading-tight">
      
      <div className="space-y-4">
        <p>
          <span className="font-bold text-gray-900">La première force de la Synergie Dermatech</span> repose sur la sélection d’actifs dermatologiques hautement efficaces, choisis pour répondre précisément aux besoins réels de la peau.
        </p>
        <p>
          Chaque formule associe des ingrédients reconnus en dermatologie pour agir directement sur les problématiques cutanées :
        </p>
        {/* Grid checklist structure blocks — 2 cols on mobile instead of stacking 1-per-row, restored to 3 cols at sm:/desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-2 gap-x-4 pt-2 pb-3 text-[12.5px] sm:text-[13px] text-gray-800 font-medium">
          <div className="flex items-center gap-2">
            <CheckIcon /> <span>Hydratation intense</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckIcon /> <span>Imperfections</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckIcon /> <span>Excès de sébum</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckIcon /> <span>Sensibilité</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckIcon /> <span>Taches pigmentaires</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckIcon /> <span>Déséquilibres cutanés</span>
          </div>
        </div>
        <p>
          Ces actifs sont rigoureusement sélectionnés et dosés afin d’offrir une efficacité visible tout en respectant la peau.
        </p>
        <p className="font-bold text-gray-900 pt-1">
          Mais chez Galby Dermatech, l’efficacité ne s’arrête pas là.
        </p>
        <p className="text-gray-700 font-light">
          Pour qu’un soin soit réellement performant, il doit aussi respecter l’écosystème naturel de la peau.
        </p>
      </div>
    </div>
  </div>
</div>

      </div>
    </section>
  );
}

// Minimal reusable SVGs check indicator icon matching the screenshot asset
function CheckIcon() {
  return (
    <svg className="w-4 h-4 text-gray-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  );
}