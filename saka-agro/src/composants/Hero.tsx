import React, { useState, useEffect } from 'react';

interface Slide {
  title: string;
  subtitle: string;
  description: string;
  backgroundImage: string;
  cta: string;
  stats: {
    number: string;
    label: string;
  };
}

interface Partner {
  name: string;
  icon: string;
}

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  
  const slides: Slide[] = [
    {
      title: "Modernisez Votre Agriculture",
      subtitle: "Des solutions innovantes pour une agriculture durable au Mali",
      description: "Accompagnement technique, formation et équipements pour optimiser vos rendements agricoles",
      backgroundImage: "🌾",
      cta: "Découvrir nos services",
      stats: { number: "500+", label: "Agriculteurs accompagnés" }
    },
    {
      title: "Formations d'Excellence",
      subtitle: "Développez vos compétences agricoles",
      description: "Programmes de formation certifiés adaptés aux réalités du terrain malien",
      backgroundImage: "📚",
      cta: "Voir les formations",
      stats: { number: "2000+", label: "Participants formés" }
    },
    {
      title: "Innovation & Technologie",
      subtitle: "L'agriculture du futur est déjà là",
      description: "Irrigation solaire, agriculture de précision et solutions digitales",
      backgroundImage: "🚀",
      cta: "Explorer l'innovation",
      stats: { number: "95%", label: "Satisfaction clients" }
    }
  ];

  const partners: Partner[] = [
    { name: "Ministère Agriculture", icon: "🏛️" },
    { name: "FAO Mali", icon: "🌍" },
    { name: "Banque Mondiale", icon: "🏦" },
    { name: "USAID Mali", icon: "🇺🇸" }
  ];

  // Auto-rotation des slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const goToSlide = (index: number): void => {
    setCurrentSlide(index);
  };

  const nextSlide = (): void => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = (): void => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative bg-gradient-to-br from-green-800 via-green-700 to-green-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent transform -skew-y-12"></div>
      </div>
      
      {/* Contenu principal */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Contenu textuel */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-green-600 rounded-full">
              <span className="text-sm font-semibold">✨ Cabinet certifié depuis 2009</span>
            </div>
            
            {/* Titre principal */}
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
                {slides[currentSlide].title}
              </h1>
              <h2 className="text-xl md:text-2xl text-green-100 mb-6">
                {slides[currentSlide].subtitle}
              </h2>
              <p className="text-lg text-green-50 leading-relaxed">
                {slides[currentSlide].description}
              </p>
            </div>

            {/* Statistique en vedette */}
            <div className="flex items-center space-x-8">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-green-300">
                  {slides[currentSlide].stats.number}
                </div>
                <div className="text-sm text-green-100">
                  {slides[currentSlide].stats.label}
                </div>
              </div>
              <div className="flex-1 h-px bg-green-600"></div>
            </div>

            {/* Boutons d'action */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-green-800 font-semibold py-4 px-8 rounded-xl hover:bg-green-50 transition duration-300 shadow-lg transform hover:scale-105">
                {slides[currentSlide].cta}
              </button>
              <button className="border-2 border-white text-white font-semibold py-4 px-8 rounded-xl hover:bg-white hover:text-green-800 transition duration-300">
                📞 Nous contacter
              </button>
            </div>

            {/* Indicateurs de slides */}
            <div className="flex space-x-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    currentSlide === index ? 'bg-white scale-125' : 'bg-green-400 hover:bg-green-200'
                  }`}
                  aria-label={`Slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Section visuelle */}
          <div className="relative">
            {/* Image/Icône principale */}
            <div className="relative bg-gradient-to-br from-green-400 to-green-600 rounded-3xl p-12 shadow-2xl transform rotate-3 hover:rotate-0 transition duration-500">
              <div className="text-center">
                <div className="text-8xl md:text-9xl mb-6 animate-bounce">
                  {slides[currentSlide].backgroundImage}
                </div>
                <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
                  <h3 className="text-xl font-bold text-white mb-2">Innovation Agricole</h3>
                  <p className="text-green-100 text-sm">
                    Technologie • Durabilité • Performance
                  </p>
                </div>
              </div>
            </div>

            {/* Éléments décoratifs */}
            <div className="absolute -top-4 -right-4 bg-yellow-400 rounded-full p-4 animate-pulse">
              <span className="text-2xl">⭐</span>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-blue-400 rounded-full p-3 animate-pulse delay-75">
              <span className="text-xl">💧</span>
            </div>
            <div className="absolute top-1/2 -right-8 bg-orange-400 rounded-full p-2 animate-pulse delay-150">
              <span className="text-lg">🌱</span>
            </div>
          </div>
        </div>

        {/* Contrôles de navigation */}
        <div className="absolute top-1/2 left-4 transform -translate-y-1/2">
          <button
            onClick={prevSlide}
            className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-3 rounded-full backdrop-blur-sm transition duration-300"
            aria-label="Slide précédent"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>
        
        <div className="absolute top-1/2 right-4 transform -translate-y-1/2">
          <button
            onClick={nextSlide}
            className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-3 rounded-full backdrop-blur-sm transition duration-300"
            aria-label="Slide suivant"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Section des partenaires */}
      <div className="relative bg-green-900 bg-opacity-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <p className="text-green-200 font-semibold">Ils nous font confiance</p>
          </div>
          <div className="flex justify-center items-center space-x-8 md:space-x-12 overflow-x-auto">
            {partners.map((partner, index) => (
              <div key={index} className="flex items-center space-x-2 bg-white bg-opacity-10 rounded-lg px-4 py-2">
                <span className="text-2xl">{partner.icon}</span>
                <span className="text-sm font-medium whitespace-nowrap">{partner.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Vague de séparation */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-12 fill-current text-white">
          <path d="M0,120 C240,40 480,40 720,80 C960,120 1200,120 1440,80 L1440,120 L0,120 Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;