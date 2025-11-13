import React from 'react';

interface Mission {
  icon: string;
  title: string;
  description: string;
}

interface Valeur {
  icon: string;
  title: string;
  description: string;
}

interface Chiffre {
  number: string;
  label: string;
  description: string;
}

const Presentation: React.FC = () => {
  const missions: Mission[] = [
    {
      icon: "🌱",
      title: "Notre Mission",
      description: "Accompagner la modernisation de l'agriculture malienne pour une production durable, rentable et respectueuse de l'environnement."
    }
  ];

  const valeurs: Valeur[] = [
    {
      icon: "🤝",
      title: "Excellence",
      description: "Nous nous engageons à fournir des services de la plus haute qualité"
    },
    {
      icon: "🌿",
      title: "Durabilité",
      description: "Nous promouvons des pratiques agricoles respectueuses de l'environnement"
    },
    {
      icon: "💡",
      title: "Innovation",
      description: "Nous intégrons les dernières technologies pour l'agriculture moderne"
    },
    {
      icon: "🤲",
      title: "Proximité",
      description: "Nous restons proches de nos clients et comprenons leurs besoins"
    }
  ];

  const chiffres: Chiffre[] = [
    {
      number: "15+",
      label: "Années d'expérience",
      description: "Au service de l'agriculture malienne"
    },
    {
      number: "500+",
      label: "Agriculteurs accompagnés",
      description: "Dans toutes les régions du Mali"
    },
    {
      number: "50+",
      label: "Projets réalisés",
      description: "Avec des partenaires nationaux et internationaux"
    },
    {
      number: "98%",
      label: "Satisfaction client",
      description: "Taux de satisfaction de nos clients"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* En-tête de la section */}
      <section className="bg-green-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              À Propos de Saka Agro
            </h1>
            <p className="text-xl text-green-100">
              Un cabinet d'expertise au service de l'agriculture malienne depuis 2009
            </p>
          </div>
        </div>
      </section>

      {/* Notre Histoire */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Notre Histoire</h2>
              <p className="text-lg text-gray-600 mb-6">
                Fondé en 2009, Saka Agro est né de la vision de transformer l'agriculture malienne 
                en apportant des solutions innovantes et durables aux défis du secteur agricole.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Depuis plus de 15 ans, nous accompagnons les agriculteurs, les coopératives et 
                les institutions dans leur développement, en combinant expertise technique et 
                connaissance du terrain malien.
              </p>
              <div className="flex items-center space-x-4">
                <div className="text-green-600 text-4xl">🏆</div>
                <div>
                  <div className="font-semibold text-gray-900">Cabinet certifié</div>
                  <div className="text-gray-600">Agréé par le Ministère de l'Agriculture</div>
                </div>
              </div>
            </div>
            <div className="relative">
              {missions.map((mission: Mission, index: number) => (
                <div key={index} className="bg-green-100 rounded-lg p-8">
                  <div className="text-6xl text-green-600 mb-4">{mission.icon}</div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">{mission.title}</h3>
                  <p className="text-gray-600">{mission.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Nos Valeurs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nos Valeurs</h2>
            <p className="text-lg text-gray-600">
              Les principes qui guident notre action quotidienne
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {valeurs.map((valeur: Valeur, index: number) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition duration-300">
                <div className="text-4xl mb-4">{valeur.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{valeur.title}</h3>
                <p className="text-gray-600">{valeur.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chiffres clés */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nos Réalisations en Chiffres</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {chiffres.map((chiffre: Chiffre, index: number) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">{chiffre.number}</div>
                <div className="text-xl font-semibold text-gray-900 mb-2">{chiffre.label}</div>
                <div className="text-gray-600">{chiffre.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision d'avenir */}
      <section className="py-16 bg-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-6">Notre Vision pour l'Avenir</h2>
            <p className="text-xl text-green-100 max-w-4xl mx-auto mb-8">
              Devenir le leader incontournable du conseil agricole au Mali et contribuer 
              à faire de notre pays une référence en matière d'agriculture durable et productive.
            </p>
            <button className="bg-white text-green-800 font-semibold py-3 px-8 rounded-lg hover:bg-green-50 transition duration-300">
              Rejoignez notre vision
            </button>
          </div>
        </div>
      </section>

      {/* Certifications et partenariats */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Certifications & Partenariats</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-4">
              <div className="text-4xl mb-2">🏛️</div>
              <div className="font-semibold text-gray-900">Ministère Agriculture</div>
            </div>
            <div className="p-4">
              <div className="text-4xl mb-2">🌍</div>
              <div className="font-semibold text-gray-900">FAO Mali</div>
            </div>
            <div className="p-4">
              <div className="text-4xl mb-2">🏦</div>
              <div className="font-semibold text-gray-900">Banque Mondiale</div>
            </div>
            <div className="p-4">
              <div className="text-4xl mb-2">🇺🇸</div>
              <div className="font-semibold text-gray-900">USAID Mali</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Presentation;