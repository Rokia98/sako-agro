import React from 'react';

interface Activite {
  titre: string;
  type: 'formation' | 'projet' | 'conseil' | 'recherche';
  description: string;
  zone: string;
  periode: string;
  beneficiaires: string;
  statut: 'En cours' | 'Terminé' | 'Planifié';
  partenaires: string[];
  resultats?: string[];
  images: string[];
}

const Activites: React.FC = () => {
  const activites: Activite[] = [
    {
      titre: "Formation en Techniques d'Irrigation Moderne",
      type: "formation",
      description: "Programme intensif de formation sur les techniques d'irrigation goutte-à-goutte et par aspersion pour 150 producteurs de la région de Ségou.",
      zone: "Région de Ségou",
      periode: "Septembre - Novembre 2024",
      beneficiaires: "150 producteurs maraîchers",
      statut: "En cours",
      partenaires: ["CMDT", "FAO Mali", "Coopératives locales"],
      resultats: [
        "120 producteurs déjà formés",
        "15 systèmes d'irrigation installés",
        "Augmentation de 35% des rendements"
      ],
      images: ["🎓", "💧", "🌱"]
    },
    {
      titre: "Projet de Diversification des Cultures",
      type: "projet",
      description: "Accompagnement de 200 agriculteurs dans la diversification de leurs cultures avec l'introduction de nouvelles variétés adaptées au climat local.",
      zone: "Région de Sikasso",
      periode: "Janvier 2024 - Décembre 2025",
      beneficiaires: "200 agriculteurs familiaux",
      statut: "En cours",
      partenaires: ["USAID Mali", "ICRISAT", "IER Mali"],
      resultats: [
        "180 agriculteurs sensibilisés",
        "5 nouvelles variétés testées",
        "12 parcelles de démonstration établies"
      ],
      images: ["🌾", "🥬", "🌽"]
    },
    {
      titre: "Conseil en Agriculture de Conservation",
      type: "conseil",
      description: "Mise en place de techniques d'agriculture de conservation pour réduire l'érosion et améliorer la fertilité des sols dans 50 villages.",
      zone: "Région de Koulikoro",
      periode: "Mars - Août 2024",
      beneficiaires: "500 familles rurales",
      statut: "Terminé",
      partenaires: ["Ministère Agriculture", "ONGs locales"],
      resultats: [
        "50 villages sensibilisés",
        "300 ha de terres restaurées",
        "Réduction de 40% de l'érosion",
        "Formation de 100 relais communautaires"
      ],
      images: ["🌱", "🏞️", "👥"]
    },
    {
      titre: "Recherche sur Variétés Résistantes à la Sécheresse",
      type: "recherche",
      description: "Programme de recherche collaborative pour développer et tester des variétés de céréales résistantes aux stress hydriques.",
      zone: "Stations de recherche nationales",
      periode: "Janvier 2023 - Décembre 2025",
      beneficiaires: "Communauté scientifique et agricole",
      statut: "En cours",
      partenaires: ["ICRISAT", "CGIAR", "Université de Bamako"],
      resultats: [
        "15 variétés en test",
        "3 publications scientifiques",
        "2 brevets en cours"
      ],
      images: ["🔬", "📊", "🧪"]
    },
    {
      titre: "Formation Coopératives Féminines",
      type: "formation",
      description: "Renforcement des capacités de 80 coopératives féminines en gestion, transformation et commercialisation des produits agricoles.",
      zone: "Régions de Mopti et Tombouctou",
      periode: "Juin - Décembre 2024",
      beneficiaires: "800 femmes rurales",
      statut: "En cours",
      partenaires: ["ONU Femmes", "PNUD", "Chambre Agriculture"],
      resultats: [
        "60 coopératives renforcées",
        "500 femmes formées",
        "25 unités de transformation créées"
      ],
      images: ["👩‍🌾", "🏭", "💼"]
    },
    {
      titre: "Projet Agroforesterie Communautaire",
      type: "projet",
      description: "Plantation d'arbres fruitiers et forestiers pour restaurer les écosystèmes dégradés et diversifier les revenus des communautés.",
      zone: "Nord Cote d'Ivoire",
      periode: "2025 - 2027",
      beneficiaires: "1000 ménages",
      statut: "Planifié",
      partenaires: ["Grande Muraille Verte", "Union Européenne"],
      images: ["🌳", "🍎", "🌍"]
    }
  ];

  const getTypeColor = (type: Activite['type']): string => {
    switch (type) {
      case 'formation':
        return 'bg-blue-100 text-blue-800';
      case 'projet':
        return 'bg-green-100 text-green-800';
      case 'conseil':
        return 'bg-purple-100 text-purple-800';
      case 'recherche':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatutColor = (statut: Activite['statut']): string => {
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

  const getTypeLabel = (type: Activite['type']): string => {
    switch (type) {
      case 'formation':
        return 'Formation';
      case 'projet':
        return 'Projet';
      case 'conseil':
        return 'Conseil';
      case 'recherche':
        return 'Recherche';
      default:
        return 'Activité';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* En-tête */}
      <section className="bg-green-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Nos Activités
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Découvrez l'ensemble de nos interventions pour le développement agricole du Cote d'Ivoire
            </p>
          </div>
        </div>
      </section>

      {/* Statistiques des activités */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600">15</div>
              <div className="text-gray-600">Formations</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600">25</div>
              <div className="text-gray-600">Projets</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600">40</div>
              <div className="text-gray-600">Missions de conseil</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600">8</div>
              <div className="text-gray-600">Recherches</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filtres par type */}
      <section className="py-8 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-white text-gray-700 px-6 py-2 rounded-full hover:bg-green-600 hover:text-white transition duration-300">
              Toutes les activités
            </button>
            <button className="bg-blue-100 text-blue-800 px-6 py-2 rounded-full hover:bg-blue-600 hover:text-white transition duration-300">
              Formations
            </button>
            <button className="bg-green-100 text-green-800 px-6 py-2 rounded-full hover:bg-green-600 hover:text-white transition duration-300">
              Projets
            </button>
            <button className="bg-purple-100 text-purple-800 px-6 py-2 rounded-full hover:bg-purple-600 hover:text-white transition duration-300">
              Conseil
            </button>
            <button className="bg-orange-100 text-orange-800 px-6 py-2 rounded-full hover:bg-orange-600 hover:text-white transition duration-300">
              Recherche
            </button>
          </div>
        </div>
      </section>

      {/* Liste des activités */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {activites.map((activite: Activite, index: number) => (
              <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden">
                <div className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    
                    {/* Informations principales */}
                    <div className="lg:col-span-3">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(activite.type)}`}>
                              {getTypeLabel(activite.type)}
                            </span>
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatutColor(activite.statut)}`}>
                              {activite.statut}
                            </span>
                          </div>
                          
                          <h3 className="text-2xl font-bold text-gray-900 mb-3">{activite.titre}</h3>
                          
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 mb-4">
                            <div className="flex items-center">
                              <span className="mr-2">📍</span>
                              {activite.zone}
                            </div>
                            <div className="flex items-center">
                              <span className="mr-2">📅</span>
                              {activite.periode}
                            </div>
                            <div className="flex items-center">
                              <span className="mr-2">👥</span>
                              {activite.beneficiaires}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex space-x-2">
                          {activite.images.map((image: string, idx: number) => (
                            <div key={idx} className="text-3xl">{image}</div>
                          ))}
                        </div>
                      </div>
                      
                      <p className="text-gray-600 mb-6">{activite.description}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3">🤝 Partenaires</h4>
                          <div className="flex flex-wrap gap-2">
                            {activite.partenaires.map((partenaire: string, idx: number) => (
                              <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                                {partenaire}
                              </span>
                            ))}
                          </div>
                        </div>
                        
                        {activite.resultats && activite.resultats.length > 0 && (
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-3">📈 Résultats</h4>
                            <ul className="space-y-1">
                              {activite.resultats.map((resultat: string, idx: number) => (
                                <li key={idx} className="text-sm text-gray-600 flex items-start">
                                  <span className="text-green-600 mr-2 mt-0.5">✓</span>
                                  {resultat}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Barre latérale */}
                    <div className="lg:col-span-1">
                      <div className="bg-gray-50 rounded-lg p-6 sticky top-6">
                        <h4 className="font-semibold text-gray-900 mb-4">Actions</h4>
                        
                        <div className="space-y-3">
                          <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition duration-300 text-sm font-semibold">
                            Voir les détails
                          </button>
                          <button className="w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition duration-300 text-sm">
                            Télécharger le rapport
                          </button>
                          {activite.type === 'formation' && (
                            <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-300 text-sm font-semibold">
                              S'inscrire
                            </button>
                          )}
                        </div>
                        
                        {activite.statut === 'En cours' && (
                          <div className="mt-6">
                            <h5 className="font-semibold text-gray-900 mb-2 text-sm">Progression</h5>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div className="bg-blue-600 h-2 rounded-full w-3/4"></div>
                            </div>
                            <div className="text-xs text-gray-500 mt-1">75% complété</div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline des activités */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Calendrier des Activités</h2>
            <p className="text-lg text-gray-600">
              Planification de nos interventions sur l'année
            </p>
          </div>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-green-300 h-full"></div>
            
            <div className="space-y-12">
              {['T1 2024', 'T2 2024', 'T3 2024', 'T4 2024'].map((trimestre: string, index: number) => (
                <div key={index} className="relative flex items-center justify-center">
                  <div className="bg-green-600 text-white rounded-full p-4 z-10">
                    <span className="font-semibold">{trimestre}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="py-16 bg-green-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Participez à nos activités</h2>
          <p className="text-xl text-green-100 mb-8">
            Rejoignez nos programmes de formation et projets de développement
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <button className="bg-white text-green-800 font-semibold py-3 px-8 rounded-lg hover:bg-green-50 transition duration-300">
              S'inscrire aux formations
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

export default Activites;