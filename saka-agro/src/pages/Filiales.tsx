import React from 'react';

interface Filiale {
  nom: string;
  pays: string;
  ville: string;
  dateCreation: string;
  statut: 'Opérationnelle' | 'En développement' | 'Projet';
  specialites: string[];
  equipe: number;
  projets: number;
  contact: {
    adresse: string;
    telephone: string;
    email: string;
  };
  logo: string;
  description: string;
}

interface Partenaire {
  nom: string;
  type: 'Institution' | 'ONG' | 'Privé' | 'Université';
  pays: string;
  domaine: string;
  logo: string;
  description: string;
}

const Filiales: React.FC = () => {
  const filiales: Filiale[] = [
    {
      nom: "Saka Agro Burkina",
      pays: "Burkina Faso",
      ville: "Ouagadougou",
      dateCreation: "2018",
      statut: "Opérationnelle",
      specialites: ["Coton biologique", "Céréales sèches", "Élevage"],
      equipe: 12,
      projets: 8,
      contact: {
        adresse: "Secteur 15, Avenue Kwame Nkrumah, Ouagadougou",
        telephone: "+226 25 XX XX XX",
        email: "burkina@saka-agro.bf"
      },
      logo: "🇧🇫",
      description: "Spécialisée dans l'accompagnement des producteurs de coton et céréales dans les régions Centre et Est du Burkina Faso."
    },
    {
      nom: "Saka Agro Sénégal",
      pays: "Sénégal", 
      ville: "Dakar",
      dateCreation: "2020",
      statut: "Opérationnelle",
      specialites: ["Horticulture", "Riziculture", "Pêche"],
      equipe: 8,
      projets: 5,
      contact: {
        adresse: "Zone B, Almadies, Dakar",
        telephone: "+221 33 XXX XX XX",
        email: "senegal@saka-agro.sn"
      },
      logo: "🇸🇳",
      description: "Focus sur le développement de l'horticulture périurbaine et l'amélioration des systèmes rizicoles dans la vallée du fleuve Sénégal."
    },
    {
      nom: "Saka Agro Côte d'Ivoire",
      pays: "Côte d'Ivoire",
      ville: "Abidjan",
      dateCreation: "2021",
      statut: "En développement",
      specialites: ["Cacao", "Café", "Palmier à huile"],
      equipe: 6,
      projets: 3,
      contact: {
        adresse: "Cocody, Boulevard Latrille, Abidjan",
        telephone: "+225 27 XX XX XX XX",
        email: "cotedivoire@saka-agro.ci"
      },
      logo: "🇨🇮",
      description: "Développement de chaînes de valeur durables pour le cacao et le café en partenariat avec les coopératives locales."
    },
    {
      nom: "Saka Agro Niger",
      pays: "Niger",
      ville: "Niamey",
      dateCreation: "2022",
      statut: "Projet",
      specialites: ["Agriculture de conservation", "Pastoralisme", "Maraîchage"],
      equipe: 4,
      projets: 2,
      contact: {
        adresse: "Quartier Plateau, Avenue de la République, Niamey",
        telephone: "+227 20 XX XX XX",
        email: "niger@saka-agro.ne"
      },
      logo: "🇳🇪",
      description: "Projet de création pour accompagner l'adaptation au changement climatique et le développement de l'irrigation."
    }
  ];

  const partenairesStrategiques: Partenaire[] = [
    {
      nom: "CEDEAO - Commission Agriculture",
      type: "Institution",
      pays: "Régional",
      domaine: "Politique agricole régionale",
      logo: "🏛️",
      description: "Partenariat pour l'harmonisation des politiques agricoles en Afrique de l'Ouest"
    },
    {
      nom: "Université Abdou Moumouni (Niger)",
      type: "Université",
      pays: "Niger",
      domaine: "Recherche et formation",
      logo: "🎓",
      description: "Collaboration en recherche-développement et formation d'étudiants"
    },
    {
      nom: "AgriProFocus West Africa",
      type: "ONG",
      pays: "Régional",
      domaine: "Développement de chaînes de valeur",
      logo: "🤝",
      description: "Réseau professionnel pour le développement du secteur privé agricole"
    },
    {
      nom: "Groupe SIFCA",
      type: "Privé",
      pays: "Côte d'Ivoire",
      domaine: "Agro-industrie",
      logo: "🏭",
      description: "Partenariat pour le développement de l'agro-industrie durable"
    }
  ];

  const getStatutColor = (statut: Filiale['statut']): string => {
    switch (statut) {
      case 'Opérationnelle':
        return 'bg-green-100 text-green-800';
      case 'En développement':
        return 'bg-yellow-100 text-yellow-800';
      case 'Projet':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: Partenaire['type']): string => {
    switch (type) {
      case 'Institution':
        return 'bg-blue-100 text-blue-800';
      case 'ONG':
        return 'bg-green-100 text-green-800';
      case 'Privé':
        return 'bg-purple-100 text-purple-800';
      case 'Université':
        return 'bg-orange-100 text-orange-800';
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
              Nos Filiales & Partenaires
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Un réseau d'expertise qui s'étend à travers l'Afrique de l'Ouest
            </p>
          </div>
        </div>
      </section>

      {/* Vue d'ensemble du réseau */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-green-600">5</div>
              <div className="text-gray-600">Pays d'intervention</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600">4</div>
              <div className="text-gray-600">Filiales</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600">30+</div>
              <div className="text-gray-600">Experts régionaux</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600">18</div>
              <div className="text-gray-600">Projets régionaux</div>
            </div>
          </div>
        </div>
      </section>

      {/* Carte du réseau */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Notre Réseau en Afrique de l'Ouest</h2>
            <p className="text-lg text-gray-600">
              Présence établie dans 5 pays avec des expertises complémentaires
            </p>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center">
              <div className="text-6xl mb-6">🗺️</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Carte Interactive</h3>
              <p className="text-gray-600 mb-6">
                Explorez notre implantation géographique et nos domaines d'expertise par pays
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-3xl mb-2">🇲🇱</div>
                  <div className="font-semibold">Mali</div>
                  <div className="text-sm text-gray-600">Siège</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-3xl mb-2">🇧🇫</div>
                  <div className="font-semibold">Burkina Faso</div>
                  <div className="text-sm text-gray-600">Opérationnelle</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-3xl mb-2">🇸🇳</div>
                  <div className="font-semibold">Sénégal</div>
                  <div className="text-sm text-gray-600">Opérationnelle</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <div className="text-3xl mb-2">🇨🇮</div>
                  <div className="font-semibold">Côte d'Ivoire</div>
                  <div className="text-sm text-gray-600">Développement</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-3xl mb-2">🇳🇪</div>
                  <div className="font-semibold">Niger</div>
                  <div className="text-sm text-gray-600">Projet</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Détails des filiales */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nos Filiales</h2>
            <p className="text-lg text-gray-600">
              Chaque filiale développe une expertise spécifique adaptée aux réalités locales
            </p>
          </div>
          
          <div className="space-y-8">
            {filiales.map((filiale: Filiale, index: number) => (
              <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden">
                <div className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    
                    {/* Informations principales */}
                    <div className="lg:col-span-3">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center">
                          <div className="text-4xl mr-4">{filiale.logo}</div>
                          <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">{filiale.nom}</h3>
                            <div className="flex items-center space-x-4 text-sm text-gray-600">
                              <span>📍 {filiale.ville}, {filiale.pays}</span>
                              <span>📅 Créée en {filiale.dateCreation}</span>
                            </div>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatutColor(filiale.statut)}`}>
                          {filiale.statut}
                        </span>
                      </div>
                      
                      <p className="text-gray-600 mb-6">{filiale.description}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3">🎯 Spécialités</h4>
                          <div className="flex flex-wrap gap-2">
                            {filiale.specialites.map((spec: string, idx: number) => (
                              <span key={idx} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                                {spec}
                              </span>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3">📊 Chiffres clés</h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Équipe:</span>
                              <span className="font-semibold">{filiale.equipe} experts</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Projets actifs:</span>
                              <span className="font-semibold">{filiale.projets} projets</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Coordonnées */}
                    <div className="lg:col-span-1">
                      <div className="bg-gray-50 rounded-lg p-6">
                        <h4 className="font-semibold text-gray-900 mb-4">📞 Contact</h4>
                        
                        <div className="space-y-3 text-sm">
                          <div>
                            <div className="text-gray-500 mb-1">Adresse:</div>
                            <div className="text-gray-900">{filiale.contact.adresse}</div>
                          </div>
                          <div>
                            <div className="text-gray-500 mb-1">Téléphone:</div>
                            <div className="text-gray-900">{filiale.contact.telephone}</div>
                          </div>
                          <div>
                            <div className="text-gray-500 mb-1">Email:</div>
                            <div className="text-gray-900">{filiale.contact.email}</div>
                          </div>
                        </div>
                        
                        <button className="w-full mt-4 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition duration-300 text-sm font-semibold">
                          Contacter la filiale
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

      {/* Partenaires stratégiques */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Partenaires Stratégiques</h2>
            <p className="text-lg text-gray-600">
              Des collaborations clés pour renforcer notre impact régional
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {partenairesStrategiques.map((partenaire: Partenaire, index: number) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center hover:bg-white hover:shadow-lg transition duration-300">
                <div className="text-4xl mb-4">{partenaire.logo}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{partenaire.nom}</h3>
                
                <div className="mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(partenaire.type)}`}>
                    {partenaire.type}
                  </span>
                </div>
                
                <div className="text-sm text-gray-600 mb-3">
                  📍 {partenaire.pays}
                </div>
                
                <div className="text-sm text-gray-600 mb-4">
                  🎯 {partenaire.domaine}
                </div>
                
                <p className="text-xs text-gray-600">{partenaire.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Opportunités de collaboration */}
      <section className="py-16 bg-green-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Rejoignez Notre Réseau</h2>
          <p className="text-xl text-green-100 mb-8">
            Explorez les opportunités de collaboration et de partenariat 
            avec le réseau Saka Agro en Afrique de l'Ouest
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <button className="bg-white text-green-800 font-semibold py-3 px-8 rounded-lg hover:bg-green-50 transition duration-300">
              Devenir partenaire
            </button>
            <button className="border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-green-800 transition duration-300">
              Opportunités de franchise
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Filiales;