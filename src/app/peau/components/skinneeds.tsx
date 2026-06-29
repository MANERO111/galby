import Image from 'next/image';

export default function SkinNeedsSection() {
  // Data arrays for easy maintenance
  const skinNeeds = [
    "déséquilibre du microbiote cutané",
    "excès de sébum",
    "déshydratation profonde",
    "sensibilité ou réactivité",
    "taches pigmentaires",
    "perte d’éclat",
    "barrière cutanée fragilisée"
  ];

  const approachSteps = [
    "actifs dermatologiques ciblés",
    "technologie Microbiome-Tech",
    "postbiotiques protecteurs"
  ];

  return (
    <section className="w-full  text-gray-900 select-none font-montserrat ">
      <div className=" md:max-w-[80%]  mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 p-3 md:p-6 items-stretch">
        
        {/* LEFT COLUMN: IDENTIFIER LES BESOINS */}
        <div className="bg-[#fcf0f0] flex flex-col justify-between p-4 md:p-8 items-stretch">
          <div>
            <h2 className="text-base md:text-4xl font-semibold  uppercase mb-3 md:mb-4 leading-tight">
              Identifier les besoins <br /> réels de votre peau
            </h2>
            <p className="text-xs md:text-2xl mb-4 md:mb-8 text-gray-800 leading-relaxed ">
              Au-delà des types de peau classiques, la peau <br /> exprime surtout des besoins biologiques <br /> spécifiques, parfois invisibles à l’œil nu :
            </p>

            {/* Pill List */}
            <div className="grid grid-cols-2 gap-2 md:flex md:flex-col md:space-y-3 md:gap-0">
              {skinNeeds.map((need, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-full px-3 py-2 md:px-6 md:py-3 flex items-center shadow-sm text-[11px] md:text-2xl font-medium md:font-semibold"
                >
                  <span className="inline-block min-w-[1.5rem] md:min-w-[2.5rem] text-gray-900">
                    {index + 1} —
                  </span>
                  <span className="text-gray-950">{need}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs md:text-2xl text-gray-800 mt-4 md:mt-8 leading-relaxed">
            Comprendre ces signaux permet d’apporter une réponse ciblée, efficace et respectueuse.
          </p>
        </div>

        {/* RIGHT COLUMN: IMAGE & NOTRE APPROCHE */}
        <div className="flex flex-col gap-4 md:gap-6">
          {/* Top Banner Image - desktop only */}
          <div className="hidden md:block w-full relative rounded-sm overflow-hidden h-[220px]">
            <Image
              src="/img/skinneed.png" // Replace with your actual filename in the public folder
              alt="Close up of clear skin texture"
              height={650}
              width={1000}
              className="object-contain "
            />
          </div>

          {/* Bottom Card Content */}
          <div className=" flex gap-2 md:gap-0  justify-between flex-grow  ">
                <div className="relative w-20 h-full rounded-lg overflow-hidden flex-shrink-0 md:hidden">
                  <Image
                    src="/img/skinneed2.jpg"
                    alt="Close up of clear skin texture"
                    fill
                    className="object-cover"
                  />
                </div>
            <div className='bg-[#fcf0f0] p-3 md:p-6'>
              {/* Mobile-only: thumbnail image next to heading */}
              <div className="flex gap-3 items-start mb-3 md:hidden">
                <h2 className="text-base font-semibold uppercase leading-tight pt-1">
                  Notre approche : la précision dermocosmétique
                </h2> 
              </div>

              {/* Desktop heading */}
              <h2 className="hidden md:block text-xl md:text-4xl font-semibold  uppercase mb-4 leading-tight">
                Notre approche : la précision <br /> dermocosmétique
              </h2>
              <p className="text-xs md:text-xl mb-4 md:mb-8 text-gray-800 leading-relaxed">
                Grâce à notre signature scientifique <strong className="font-bold">Synergie Dermatech</strong>, nous développons des protocoles capables d’agir simultanément sur plusieurs mécanismes biologiques :
              </p>

              {/* Pill List */}
              <div className="grid grid-cols-2 gap-2 md:flex md:flex-col md:space-y-3 md:gap-0">
                {approachSteps.map((step, index) => (
                  <div 
                    key={index} 
                    className="bg-white rounded-full px-3 py-1 md:px-6 md:py-3 flex items-center shadow-sm text-[8px] md:text-2xl font-medium md:font-semibold"
                  >
                    <span className="inline-block min-w-[1.5rem] md:min-w-[2.5rem] text-gray-900">
                      {index + 1} —
                    </span>
                    <span className="text-gray-950">{step}</span>
                  </div>
                ))}
              </div>
            <p className="text-xs md:text-2xl text-gray-800 mt-4 md:mt-8 leading-relaxed">
              Cette approche globale permet d’offrir à chaque peau exactement ce dont elle a besoin — ni plus, ni moins.
            </p>

            </div>


          </div>
        </div>

      </div>
    </section>
  );
}