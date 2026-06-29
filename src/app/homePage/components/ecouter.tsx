import React from 'react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      beforeImage: "./img/fatigue1.png",
      afterImage: "./img/fatigue2.png",
      beforeLabel: "DAY 01",
      afterLabel: "DAY 26",
      title: "Signes de fatigue",
      description: "Restaurez l'éclat naturel de votre peau.",
      category: "eyes"
    },
    {
      id: 2,
      beforeImage: "./img/imperfections1.png",
      afterImage: "./img/imperfections2.png",
      beforeLabel: "DAY 01",
      afterLabel: "DAY 23",
      title: "Imperfections",
      description: "Une peau nette, équilibrée et affinée.",
      category: "skin"
    },
    {
      id: 3,
      beforeImage: "./img/age1.png",
      afterImage: "./img/age2.png",
      beforeLabel: "DAY 01",
      afterLabel: "DAY 37",
      title: "Signes de l'âge",
      description: "Peau plus lisse, plus ferme et visiblement rajeunie.",
      category: "aging"
    },
    {
      id: 4,
      beforeImage: "./img/rouge1.png",
      afterImage: "./img/rouge2.png",
      beforeLabel: "DAY 01",
      afterLabel: "DAY 18",
      title: "Rougeurs & sensibilité",
      description: "Une peau apaisée, douce et confortable.",
      category: "sensitivity"
    }
  ];

  return (
    <div className="bg-white py-16 max-md:py-10 font-montserrat">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-12 max-md:mb-8">
          <p className="text-gray-600 text-lg font-light mb-2 max-md:text-sm max-md:mb-1 max-md:text-gray-800">
            Écoutez ce que
          </p>
          <h2 className="text-4xl lg:text-5xl font-semibold text-gray-900 max-md:text-xl max-md:font-black max-md:tracking-wider max-md:uppercase">
            nos clients ont à dire
          </h2>
        </div>

        {/* Testimonials Grid */}
        {/* Forced grid-cols-2 on mobile, keeping your original columns on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-2 max-md:gap-3">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id} 
              className="bg-[#FFF4F4] max-md:bg-[#FFF5F5] rounded-lg max-md:rounded-2xl overflow-hidden shadow-sm h-160 max-md:h-auto max-md:p-2 max-md:flex max-md:flex-col max-md:justify-between"
            >
              
              {/* Before/After Images */}
              <div className="relative h-auto max-md:rounded-xl max-md:overflow-hidden max-md:aspect-[3/4]">
                <div className="flex h-full">
                  {/* Before Image */}
                  <div className="w-1/2 relative">
                    <img 
                      src={testimonial.beforeImage}
                      alt={`${testimonial.title} - Before`}
                      className="w-full h-130 max-md:h-full object-cover"
                    />
                    {/* Day Overlay Badge for Mobile Only */}
                    <span className="hidden max-md:block absolute bottom-2 left-0 right-0 text-center text-[9px] font-light text-white/90 drop-shadow-sm tracking-wider">
                      {testimonial.beforeLabel}
                    </span>
                  </div>
                  {/* After Image */}
                  <div className="w-1/2 relative">
                    <img 
                      src={testimonial.afterImage}
                      alt={`${testimonial.title} - After`}
                      className="w-full h-130 max-md:h-full object-cover"
                    />
                    {/* Day Overlay Badge for Mobile Only */}
                    <span className="hidden max-md:block absolute bottom-2 left-0 right-0 text-center text-[9px] font-light text-white/90 drop-shadow-sm tracking-wider">
                      {testimonial.afterLabel}
                    </span>
                  </div>
                </div>
                {/* Dividing line */}
                <div className="absolute top-0 left-1/2 w-0.5 h-full bg-white max-md:bg-white/40 transform -translate-x-px"></div>
              </div>

              {/* Content */}
              <div className="p-6 max-md:pt-3 max-md:pb-1 max-md:px-1 max-md:text-left font-montserrat flex-1 flex flex-col justify-start">
                <h3 className="text-lg font-bold text-gray-900 max-md:text-xs max-md:mb-0.5 max-md:leading-tight">
                  {testimonial.title}
                </h3>
                <p className="text-gray-800 text-sm leading-relaxed max-md:text-[10px] max-md:leading-tight max-md:text-gray-700">
                  {testimonial.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Optional CTA */}
        <div className="text-center mt-12 max-md:mt-10">
          <button className="border-2 max-md:border border-gray-800 text-gray-800 px-8 py-3 max-md:px-6 max-md:py-2.5 hover:bg-gray-800 hover:text-white transition-colors duration-300 font-medium tracking-wide max-md:tracking-widest max-md:text-xs max-md:uppercase rounded max-md:rounded-sm">
            Voir plus de témoignages
          </button>
        </div>
      </div>
    </div>
  ); 
};

export default TestimonialsSection;