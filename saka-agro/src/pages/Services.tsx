import React from 'react';

interface ServiceDetail {
  title: string;
  icon: string;
  description: string;
  details: string[];
}

interface WorkStep {
  number: number;
  title: string;
  description: string;
}

const Services: React.FC = () => {
  const services: ServiceDetail[] = [
    {
      title: "Conseil Agronomique",
      icon: "🌾",
      description: "Expertise technique pour optimiser vos rendements agricoles",
      details: [
        "Analyse des sols et recommandations",
        "Planification des cultures",
        "Gestion intégrée des ravageurs",
        "Optimisation de l'irrigation"
      ]
    },
    {
      title: "Mécanisation Agricole",
      icon: "🚜",
      description: "Solutions d'équipement pour moderniser votre exploitation",
      details: [
        "Fourniture d'équipements agricoles",
        "Formation à l'utilisation",
        "Maintenance et réparation",
        "Financement adapté"
      ]
    },
    {
      title: "Irrigation et Hydraulique",
      icon: "💧",
      description: "Systèmes d'irrigation efficaces et durables",
      details: [
        "Conception de systèmes d'irrigation",
        "Installation goutte-à-goutte",
        "Forages et pompage solaire",
        "Gestion de l'eau agricole"
      ]
    },
    {
      title: "Transformation Agroalimentaire",
      icon: "🏭",
      description: "Valorisation de vos productions agricoles",
      details: [
        "Études de faisabilité",
        "Conception d'unités de transformation",
        "Formation aux techniques de transformation",
        "Appui à la commercialisation"
      ]
    },
    {
      title: "Conseil en Agribusiness",
      icon: "💼",
      description: "Développement de votre entreprise agricole",
      details: [
        "Élaboration de business plans",
        "Recherche de financement",
        "Études de marché",
        "Stratégies de commercialisation"
      ]
    },
    {
      title: "Environnement et Durabilité",
      icon: "🌱",
      description: "Pratiques agricoles respectueuses de l'environnement",
      details: [
        "Agriculture biologique",
        "Gestion des déchets agricoles",
        "Agroforesterie",
        "Certification environnementale"
      ]
    }
  ];

  const workSteps: WorkStep[] = [
    {
      number: 1,
      title: "Diagnostic",
      description: "Analyse approfondie de votre situation et de vos besoins"
    },
    {
      number: 2,
      title: "Planification",
      description: "Élaboration d'un plan d'action personnalisé et détaillé"
    },
    {
      number: 3,
      title: "Mise en œuvre",
      description: "Accompagnement dans la réalisation des recommandations"
    },
    {
      number: 4,
      title: "Suivi",
      description: "Évaluation des résultats et ajustements nécessaires"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* En-tête */}
      <section className="bg-green-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Nos Services
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Des solutions complètes et personnalisées pour accompagner votre développement agricole
            </p>
          </div>
        </div>
      </section>

      {/* Services principaux */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service: ServiceDetail, index: number) => (
              <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden">
                <div className="p-8">
                  <div className="text-5xl mb-4">{service.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  
                  <ul className="space-y-2 mb-6">
                    {service.details.map((detail: string, idx: number) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <span className="text-green-600 mr-2">✓</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                  
                  <button className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition duration-300 font-semibold">
                    En savoir plus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Processus de travail */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Notre Processus de Travail
            </h2>
            <p className="text-lg text-gray-600">
              Une approche méthodique pour garantir le succès de vos projets
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {workSteps.map((step: WorkStep, index: number) => (
              <div key={index} className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-green-600">{step.number}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="py-16 bg-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Prêt à démarrer votre projet ?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Contactez-nous dès aujourd'hui pour une consultation gratuite et découvrez 
            comment nous pouvons vous aider à atteindre vos objectifs agricoles.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <button className="bg-white text-green-800 font-semibold py-3 px-8 rounded-lg hover:bg-green-50 transition duration-300">
              Demander un devis
            </button>
            <button className="border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-green-800 transition duration-300">
              Planifier une consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;