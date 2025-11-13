import React from 'react';

const Accueil: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Bienvenue chez Saka Agro
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-green-100">
              Votre partenaire de confiance pour l'innovation agricole au Cote d'Ivoire
            </p>
            <div className="flex flex-col md:flex-row justify-center gap-4">
              <button className="bg-white text-green-800 font-semibold py-3 px-8 rounded-lg hover:bg-green-50 transition duration-300">
                Découvrir nos services
              </button>
              <button className="border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-green-800 transition duration-300">
                Nous contacter
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Statistiques */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-green-600">500+</div>
              <div className="text-gray-600">Agriculteurs accompagnés</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600">15+</div>
              <div className="text-gray-600">Années d'expérience</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600">50+</div>
              <div className="text-gray-600">Projets réalisés</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600">98%</div>
              <div className="text-gray-600">Satisfaction client</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services en vedette */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nos Services Principaux
            </h2>
            <p className="text-lg text-gray-600">
              Des solutions complètes pour moderniser l'agriculture ivoirienne
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition duration-300">
              <div className="text-green-600 text-5xl mb-4">🌾</div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-900">Conseil Agronomique</h3>
              <p className="text-gray-600 mb-6">
                Optimisation des rendements, gestion des cultures et conseils techniques personnalisés
              </p>
              <button className="text-green-600 font-semibold hover:text-green-800 transition duration-300">
                En savoir plus →
              </button>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition duration-300">
              <div className="text-green-600 text-5xl mb-4">📚</div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-900">Formations</h3>
              <p className="text-gray-600 mb-6">
                Programmes de formation pour développer les compétences des agriculteurs
              </p>
              <button className="text-green-600 font-semibold hover:text-green-800 transition duration-300">
                En savoir plus →
              </button>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition duration-300">
              <div className="text-green-600 text-5xl mb-4">🚜</div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-900">Équipements</h3>
              <p className="text-gray-600 mb-6">
                Fourniture et maintenance d'équipements agricoles modernes
              </p>
              <button className="text-green-600 font-semibold hover:text-green-800 transition duration-300">
                En savoir plus →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Témoignages */}
      <section className="py-16 bg-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ce que disent nos clients
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-green-700 p-6 rounded-lg">
              <p className="text-lg mb-4">
                "Grâce à Saka Agro, j'ai pu augmenter ma production de riz de 40%. 
                Leur accompagnement technique est exceptionnel."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mr-4">
                  <span className="text-xl">👨‍🌾</span>
                </div>
                <div>
                  <div className="font-semibold">Amadou Traoré</div>
                  <div className="text-green-200">Producteur de riz, Ségou</div>
                </div>
              </div>
            </div>
            <div className="bg-green-700 p-6 rounded-lg">
              <p className="text-lg mb-4">
                "Les formations dispensées m'ont permis d'adopter de nouvelles techniques. 
                Ma coopérative a doublé ses revenus en 2 ans."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mr-4">
                  <span className="text-xl">👩‍🌾</span>
                </div>
                <div>
                  <div className="font-semibold">Fatoumata Keita</div>
                  <div className="text-green-200">Présidente coopérative, Sikasso</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Accueil;