"use client";

import React, { useRef, useEffect, useState } from 'react';
import Image from 'next/image';

export default function DermatechLanding() {
  // Create refs for smooth scrolling to each section
  const medecinsRef = useRef<HTMLDivElement>(null);
  const pharmaciensRef = useRef<HTMLDivElement>(null);
  const consommateursRef = useRef<HTMLDivElement>(null);
  
  // State to track which section is currently active
  const [activeTab, setActiveTab] = useState<'medecins' | 'pharmaciens' | 'consommateurs'>('medecins');

  const scrollToSection = (elementRef: React.RefObject<HTMLDivElement | null>, tabId: 'medecins' | 'pharmaciens' | 'consommateurs') => {
    setActiveTab(tabId);
    elementRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Function to determine which section is currently in view
  const handleScroll = () => {
    const scrollPosition = window.scrollY + 100; // Offset for better UX
    
    const medecinsTop = medecinsRef.current?.offsetTop ?? 0;
    const pharmaciensTop = pharmaciensRef.current?.offsetTop ?? 0;
    const consommateursTop = consommateursRef.current?.offsetTop ?? 0;
    
    // Find which section is currently active based on scroll position
    if (scrollPosition >= consommateursTop - 200) {
      setActiveTab('consommateurs');
    } else if (scrollPosition >= pharmaciensTop - 200) {
      setActiveTab('pharmaciens');
    } else if (scrollPosition >= medecinsTop - 200) {
      setActiveTab('medecins');
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Helper function to get tab button classes
  const getTabButtonClass = (tabId: 'medecins' | 'pharmaciens' | 'consommateurs') => {
    const isActive = activeTab === tabId;
    return `
      relative h-full flex items-center px-2 cursor-pointer transition-colors duration-200
      ${isActive ? 'text-[#E13A20]' : 'text-gray-400 hover:text-gray-600'}
    `;
  };

  return (
    <div className="w-full antialiased text-gray-800 bg-white pb-40 font-montserrat">
      
      {/* --- TOP NAVIGATION BAR --- */}
      <div className="sticky top-0 bg-white z-50 border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4">
          <nav className="flex justify-center items-center gap-4 sm:gap-12 md:gap-20 text-[11px] sm:text-xs md:text-sm font-bold uppercase tracking-wider md:h-16 h-8">
            
            {/* Tab 1: Les Médecins */}
            <button 
              onClick={() => scrollToSection(medecinsRef, 'medecins')}
              className={getTabButtonClass('medecins') + ' max-md:text-[8px]'}
            >
              LES MÉDECINS
              {/* Red active line and little indicator arrow */}
              {activeTab === 'medecins' && (
                <>
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#E13A20]" />
                  <div className="absolute bottom-[2px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[4px] border-b-[#E13A20]" />
                </>
              )}
            </button>

            {/* Tab 2: Les Pharmaciens */}
            <button 
              onClick={() => scrollToSection(pharmaciensRef, 'pharmaciens')}
              className={getTabButtonClass('pharmaciens') + ' max-md:text-[8px]'}
            >
              LES PHARMACIENS & PARAPHARMACIENS
              {activeTab === 'pharmaciens' && (
                <>
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#E13A20]" />
                  <div className="absolute bottom-[2px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[4px] border-b-[#E13A20]" />
                </>
              )}
            </button>

            {/* Tab 3: Les Consommateurs */}
            <button 
              onClick={() => scrollToSection(consommateursRef, 'consommateurs')}
              className={getTabButtonClass('consommateurs') + ' max-md:text-[8px]'}
            >
              LES CONSOMMATEURS
              {activeTab === 'consommateurs' && (
                <>
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#E13A20]" />
                  <div className="absolute bottom-[2px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[4px] border-b-[#E13A20]" />
                </>
              )}
            </button>

          </nav>
        </div>
      </div>


      {/* --- 1. NOS EXPERTS MÉDICAUX SECTION --- */}
      <section ref={medecinsRef} className="px-6 py-12 md:py-16 mx-auto scroll-mt-16 bg-[#f4faff]">
        <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-4xl font-light text-gray-900 tracking-tight">
            Nos Experts <span className="font-bold">Médicaux Dermatech</span>
          </h2>
          <p className="mt-2 text-sm md:text-xl text-gray-900 max-w-6xl mx-auto">
            Séduits par la rigueur scientifique, la technologie du microbiome suisse et les résultats cliniques visibles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4 text-sm md:text-xl leading-relaxed text-gray-900 order-2 md:order-1 max-md:text-center">
            <p>
              Ils ont intégré nos soins dans leurs protocoles et leurs ordonnances.
            </p>
            <p>
              <span className="font-bold text-gray-900">Nos produits</span> sont devenus des alliés thérapeutiques dans la prise en charge de peaux sèches, grasses, pigmentées ou sensibles.
            </p>
            <p>
              Chaque prescription est une preuve de confiance médicale, chaque ordonnance une reconnaissance du sérieux de Galby Dermatech.
            </p>
          </div>
          <div className="relative h-[450px] md:h-[550px] w-full rounded-2xl overflow-hidden shadow-sm order-1 md:order-2">
            <Image 
              src="/img/cible1.png" 
              alt="Experts Médicaux"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        <p className="text-center italic mt-10 text-gray-900 max-w-5xl mx-auto text-sm md:text-3xl">
          Des formules précises, stables, et efficaces, qui respectent la barrière <br /> cutanée tout en apportant un résultat rapide et durable
        </p>
        </div>
      </section>


      {/* --- 2. NOTRE RÉSEAU OFFICINAL SECTION --- */}
      <section ref={pharmaciensRef} className="bg-[#fff7f4] px-6 py-12 md:py-16 scroll-mt-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-4xl font-light text-gray-900 tracking-tight">
              Notre Réseau <span className="font-bold">Officinal Dermatech</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="relative h-[450px] md:h-[550px] w-full rounded-2xl overflow-hidden shadow-sm">
              <Image 
                src="/img/cible2.png" 
                alt="Réseau Officinal"
                fill
                className="object-cover"
              />
            </div>
            
            <div className="space-y-4 text-sm md:text-xl leading-relaxed text-gray-900">
              <p>
                Dans les pharmacies et parapharmacies, Galby <br className="hidden md:block" />
                 Dermatech est devenu une référence de confiance. <br />
                  Les pharmaciens apprécient la cohérence des <br className="hidden md:block" />
                   gammes et la complétude des routines :
              </p>
              <ul className="space-y-2 list-disc list-inside pl-2">
                <li><span className="font-bold text-gray-900">Hydraskin pour hydrater et apaiser</span> </li>
                <li><span className="font-bold text-gray-900">Matiskin pour réguler et matifier</span></li>
                <li><span className="font-bold text-gray-900">Uniskin pour unifier et illuminer</span></li>
              </ul>
              <p>
                Chaque ligne offre une solution claire, structurée et <br /> efficace à  conseiller selon le type de peau et le <br /> besoin réel du client.
              </p>
              <p>
                Galby simplifie le conseil, valorise le rôle du <br /> pharmacien  et renforce la relation de confiance entre <br /> le professionnel et le consommateur.
              </p>
            </div>
          </div>

          <p className="text-center italic mt-10 text-gray-900 max-w-7xl mx-auto text-sm md:text-3xl">
            Une marque pensée pour accompagner le conseil dermocosmétique <br /> au quotidien, avec des résultats que les clients reviennent confirmer.
          </p>
        </div>
      </section>


      {/* --- 3. NOTRE COMMUNAUTÉ SECTION --- */}
      <section ref={consommateursRef} className="bg-[#f4fff6] px-6 py-12 md:py-16 scroll-mt-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-4xl font-light text-gray-900 tracking-tight">
              Notre <span className="font-bold">Communauté Dermatech</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-md:text-center">
            <div className="space-y-4 text-sm md:text-xl leading-relaxed text-gray-900 order-2 md:order-1">
              <p>
                Galby Dermatech s'adresse à toutes celles et ceux qui veulent se réconcilier avec leur peau.
              </p>
              <p>
                Hommes et femmes, à partir de 15 ans, toutes classes sociales confondues :
              </p>
              <p className="pl-2 border-l-2 border-emerald-200 text-gray-600 italic">
                des étudiantes aux entrepreneures, des femmes au foyer aux professionnelles, des jeunes hommes actifs aux pères de famille attentifs à leur apparence.
              </p>
              <p>
                Nos formules sont accessibles, efficaces et sensorielles, adaptées aux réalités du climat maghrébin et aux rythmes de vie modernes.
              </p>
              <p>
                Chaque produit est un gesture d'amour de soi, une solution visible et simple pour retrouver confiance, équilibre et lumière.
              </p>
            </div>
            
            <div className="relative h-[450px] md:h-[550px] w-full rounded-2xl overflow-hidden shadow-sm order-1 md:order-2">
              <Image 
                src="/img/cible1.png" 
                alt="Notre Communauté"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <p className="text-center italic font-light mt-12 text-gray-900 max-w-7xl mx-auto text-sm md:text-3xl">
            Galby Dermatech, c'est la marque de ceux qui vivent leur peau chaque <br /> jour — et choisissent enfin de l'aimer.
          </p>
        </div>
      </section>

      <section className="px-6 py-8 md:py-12 scroll-mt-16">
        <div className="max-w-7xl mx-auto py-12 flex justify-center items-center ">
            <h1 className="text-2xl md:text-3xl font-light text-gray-900 tracking-tight text-center">
              Des médecins qui prescrivent, des pharmaciens qui conseillent, et <br /> community qui sourient enfin devant leur miroir. <br />
              <span className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">Voilà la vraie réussite de Galby Dermatech</span>
            </h1>
        </div>
      </section>
    </div>
  );
}