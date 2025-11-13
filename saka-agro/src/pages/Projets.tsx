import React from 'react';

interface Projet {
  titre: string;
  client: string;
  periode: string;
  zone: string;
  statut: 'En cours' | 'Terminé' | 'Planifié';
  image: string;
  description: string;
  objectifs: string[];
  resultats: string[];
}

const Projets: React.FC = () => {
  const projets: Projet[] = [
    {
      titre: "Programme d'Amélioration de la Riziculture",
      client: "Ministère de l'Agriculture",
      periode: "2022 - 2024",
      zone: "Région de Ségou",
      statut: "En cours",
      image: "🌾",
      description: "Modernisation des techniques de riziculture pour 1000 producteurs",
      objectifs: [
        "Augmentation des rendements de 30%",
        "Formation de 1000 riziculteurs",
        "Installation de 50 systèmes d'irrigation",
        "Création de 10 coopératives"
      ],
      resultats: [
        "800 producteurs formés",
        "25% d'augmentation des rendements",
        "35 systèmes d'irrigation installés"
      ]
    },
    {
      titre: "Projet de Développement de l'Horticulture",
      client: "Banque Mondiale",
      periode: "2021 - 2023",
      zone: "Région de Sikasso",
      statut: "Terminé",
      image: "🥬",
      description: "Développement des chaînes de valeur horticoles dans la région de Sikasso",
      objectifs: [
        "Formation de 500 maraîchers",
        "Construction de 20 magasins de stockage",
        "Mise en place de circuits de commercialisation",
        "Certification biologique pour 100 producteurs"
      ],
      resultats: [
        "650 maraîchers formés",
        "25 magasins construits",
        "120 producteurs certifiés bio",
        "Revenus augmentés de 40%"
      ]
    },
    {
      titre: "Initiative Jeunes Entrepreneurs Agricoles",
      client: "USAID Mali",
      periode: "2023 - 2025",
      zone: "Nationale",
      statut: "En cours",
      image: "👨‍🌾",
      description: "Accompagnement de 200 jeunes dans la création d'entreprises agricoles",
      objectifs: [
        "Formation de 200 jeunes entrepreneurs",
        "Création de 100 entreprises agricoles",
        "Accès au financement pour 80% des participants",
        "Génération de 500 emplois directs"
      ],
      resultats: [
        "150 jeunes formés",
        "65 entreprises créées",
        "300 emplois générés"
      ]
    },
    {
      titre: "Programme de Mécanisation Agricole",
      client: "FAO Mali",
      periode: "2022 - 2024",
      zone: "Régions de Kayes et Koulikoro",
      statut: "En cours",
      image: "🚜",
      description: "Introduction d'équipements agricoles modernes dans les exploitations familiales",
      objectifs: [
        "Distribution de 100 tracteurs",
        "Formation de 500 conducteurs",
        "Création de 20 centres de services",
        "Réduction du temps de travail de 50%"
      ],
      resultats: [
        "75 tracteurs distribués",
        "400 conducteurs formés",
        "15 centres opérationnels"
      ]
    },
    {
      titre: "Projet d'Irrigation Solaire",
      client: "Gouvernement du Mali",
      periode: "2023 - 2026",
      zone: "Région de Mopti",
      statut: "En cours",
      image: "☀️",
      description: "Installation de systèmes d'irrigation solaire pour 300 exploitations",
      objectifs: [
        "Installation de 300 pompes solaires",
        "Formation de 300 producteurs",
        "Augmentation de la production de 60%",
        "Réduction des coûts d'énergie de 70%"
      ],
      resultats: [
        "200 pompes installées",
        "250 producteurs formés",
        "40% d'augmentation de production"
      ]
    },
    {
      titre: "Programme de Sécurité Alimentaire",
      client: "Union Européenne",
      periode: "2024 - 2027",
      zone: "Nord Mali",
      statut: "Planifié",
      image: "🌽",
      description: "Amélioration de la sécurité alimentaire dans les zones vulnérables du Nord",
      objectifs: [
        "Assistance à 2000 ménages",
        "Distribution de semences améliorées",
        "Formation aux techniques de conservation",
        "Construction de banques céréalières"
      ],
      resultats: []
    }
  ];

  const getStatutColor = (statut: Projet['statut']): string => {
    switch (statut) {
      case 'En cours':
        return 'bg-blue-100 text-blue-800';
      case 'Terminé':
        return 'bg-green-100 text-green-800';
      case 'Planifié':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* En-tête */}
      <section className="bg-green-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Nos Projets
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Découvrez nos réalisations et projets en cours pour transformer l'agriculture malienne
            </p>
          </div>
        </div>
      </section>

      {/* Statistiques des projets */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-green-600">50+</div>
              <div className="text-gray-600">Projets réalisés</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600">12</div>
              <div className="text-gray-600">Projets en cours</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-yellow-600">5</div>
              <div className="text-gray-600">Projets planifiés</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600">15M€</div>
              <div className="text-gray-600">Valeur totale</div>
            </div>
          </div>
        </div>
      </section>

      {/* Liste des projets */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {projets.map((projet: Projet, index: number) => (
              <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden">
                <div className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Informations principales */}
                    <div className="lg:col-span-2">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center">
                          <div className="text-4xl mr-4">{projet.image}</div>
                          <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">{projet.titre}</h3>
                            <div className="flex items-center space-x-4 text-sm text-gray-600">
                              <span>👤 {projet.client}</span>
                              <span>📅 {projet.periode}</span>
                              <span>📍 {projet.zone}</span>
                            </div>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatutColor(projet.statut)}`}>
                          {projet.statut}
                        </span>
                      </div>
                      
                      <p className="text-gray-600 mb-6">{projet.description}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3">🎯 Objectifs</h4>
                          <ul className="space-y-2">
                            {projet.objectifs.map((objectif: string, idx: number) => (
                              <li key={idx} className="text-sm text-gray-600 flex items-start">
                                <span className="text-green-600 mr-2 mt-0.5">•</span>
                                {objectif}
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        {projet.resultats.length > 0 && (
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-3">📈 Résultats</h4>
                            <ul className="space-y-2">
                              {projet.resultats.map((resultat: string, idx: number) => (
                                <li key={idx} className="text-sm text-gray-600 flex items-start">
                                  <span className="text-blue-600 mr-2 mt-0.5">✓</span>
                                  {resultat}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Barre de progression */}
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 mb-4">Avancement du projet</h4>
                      
                      {projet.statut === 'Terminé' && (
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Progression</span>
                            <span className="font-semibold text-green-600">100%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-green-600 h-2 rounded-full w-full"></div>
                          </div>
                        </div>
                      )}
                      
                      {projet.statut === 'En cours' && (
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Progression</span>
                            <span className="font-semibold text-blue-600">75%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-blue-600 h-2 rounded-full w-3/4"></div>
                          </div>
                        </div>
                      )}
                      
                      {projet.statut === 'Planifié' && (
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Progression</span>
                            <span className="font-semibold text-yellow-600">0%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-yellow-600 h-2 rounded-full w-0"></div>
                          </div>
                        </div>
                      )}
                      
                      <div className="mt-6 space-y-3">
                        <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition duration-300 text-sm font-semibold">
                          Voir les détails
                        </button>
                        <button className="w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition duration-300 text-sm">
                          Télécharger le rapport
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="py-16 bg-green-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Vous avez un projet agricole ?</h2>
          <p className="text-xl text-green-100 mb-8">
            Contactez-nous pour discuter de vos besoins et développer ensemble des solutions innovantes
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <button className="bg-white text-green-800 font-semibold py-3 px-8 rounded-lg hover:bg-green-50 transition duration-300">
              Proposer un projet
            </button>
            <button className="border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-green-800 transition duration-300">
              Devenir partenaire
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projets;