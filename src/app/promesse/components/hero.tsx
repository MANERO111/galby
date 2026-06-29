import React from 'react';
import Image from 'next/image';

export default function DermatechHero() {
    return (
        <div className="w-full font-montserrat text-gray-800 bg-white pb-40">

            {/* 1. BREADCRUMBS */}
            <div className="max-w-[95%] mx-auto px-6 py-8 flex items-center gap-2 text-xs uppercase pl-20 tracking-wider text-gray-400 font-medium max-md:hidden">
                <span className="hover:text-gray-600 cursor-pointer underline decoration-gray-300 underline-offset-4">
                    LA MARQUE
                </span>
                <span className="text-gray-300 text-[10px]">&gt;</span>
                <span className="text-gray-500 font-semibold">
                    NOTRE PROMESSE
                </span>
            </div>

            {/* 2. HERO BANNER WITH GLASS OVERLAY */}
            <section className="max-w-[95%] mx-auto py-4 px-4 md:px-6 mb-12">
                <div className="relative w-full h-[150px] sm:h-[400px] md:h-[450px] rounded-2xl overflow-hidden shadow-sm flex items-center justify-center">

                    {/* Background Hero Image */}
                    <Image
                        src="/img/promesse_hero.jpg" // Replace with your hero image asset path
                        alt="Chez Galby Dermatech"
                        fill
                        className="object-cover object-end"
                        priority
                    />

                    {/* Dark overlay mix to ensure text contrast */}
                    <div className="absolute max-md:block hidden  inset-0 bg-black/15 mix-blend-multiply" />

                    {/* Frosted Glass Floating Text Wrapper */}
                    <div className="relative z-10 text-center text-white px-4 max-w-3xl mx-auto drop-shadow-sm">
                        <p className="text-[10px] sm:text-lg md:text-3xl font-light mb-3 tracking-wide opacity-95">
                            Chez Galby Dermatech, nous partons d'une vérité essentielle :
                        </p>

                        {/* The Bordered Box */}
                        <div className="border border-white/20 bg-black/20 backdrop-blur rounded-sm shadow-lg mx-auto  w-[70%] md:w-full px-2 py-2 md:px-8 md:py-6">
                            <h1 className="text-[8px] md:text-2xl lg:text-3xl font-semibold uppercase tracking-widest leading-relaxed">
                                Chaque peau est unique — et mérite <br className="hidden sm:inline" />
                                une réponse sur mesure.
                            </h1>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. CORE PROMISE TEXT BODY */}
            <section className="w-full mx-auto px-6 text-center space-y-2 md:space-y-4 mb-16">
                <p className="text-sm md:text-xl leading-relaxed text-gray-900 max-w-7xl mx-auto">
                    Aucune peau ne réagit de la même façon, car chacune possède son propre équilibre biologique, son microbiote, son niveau de sensibilité et ses besoins spécifiques. C’est pourquoi nous ne croyons pas aux solutions universelles. Nous concevons des soins capables de s’adapter à l’intelligence naturelle de la peau, plutôt que de l’imposer à des formules standardisées.
                </p>

                <p className="text-sm md:text-xl font-light tracking-wide text-gray-900">
                    Au cœur de cet engagement se trouve notre signature scientifique exclusive :
                </p>

                {/* 4. SYNERGIE DERMATECH LOGO / BRANDING GRAPHIC */}
                <div className=" flex justify-center items-center">
                    <div className="relative w-[300px] sm:w-[700px] h-[70px] md:h-[150px]">
                        <Image
                            src="/img/synergie_logo.png" // Replace with your title title + cross asset path
                            alt="La Synergie Dermatech"
                            fill
                            className="object-contain"
                        />
                    </div>
                </div>

                {/* 5. ARCHITECTURE & FOOTER MANIFESTO */}
                <div className="space-y-4 max-w-7xl mx-auto pt-2">
                    <p className="text-sm md:text-xl leading-relaxed text-gray-900">
                        Une architecture de formulation avancée qui associe plusieurs dimensions complémentaires pour agir de manière <br /> globale et ciblée
                    </p>
                    <p className="text-sm md:text-xl text-gray-700">
                        <span className="font-bold text-gray-900">Cette synergie</span> permet d’obtenir des résultats visibles tout en respectant profondément la physiologie cutanée.
                    </p>
                </div>

                {/* Bold Bottom Statement */}
                <div className="pt-6 border-t border-gray-100">
                    <h3 className="text-sm sm:text-lg md:text-3xl font-bold uppercase tracking-widest text-gray-900 leading-relaxed">
                        Les soins n’agissent pas contre la peau — <br className="hidden sm:inline" />
                        ils travaillent avec elle.
                    </h3>
                </div>
            </section>

        </div>
    );
}