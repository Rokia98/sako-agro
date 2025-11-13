import React from 'react';

interface MembreEquipe {
  nom: string;
  poste: string;
  specialite: string;
  experience: string;
  email: string;
  linkedin: string;
  photo: string;
  bio: string;
  competences: string[];
  diplomes: string[];
}

interface Departement {
  nom: string;
  description: string;
  icon: string;
  responsable: string;
  membres: number;
}

const Equipe: React.FC = () => {
  const equipeDirection: MembreEquipe[] = [
    {
      nom: "Dr. Ibrahim SANGARE",
      poste: "Directeur Général",
      specialite: "Développement Rural",
      experience: "20 ans",
      email: "i.sangare@saka-agro.ml",
      linkedin: "ibrahim-sangare",
      photo: "👨‍💼",
      bio: "Expert en développement rural avec plus de 20 ans d'expérience dans la gestion de projets agricoles au Mali et en Afrique de l'Ouest.",
      competences: ["Management", "Stratégie", "Développement Rural", "Gestion de Projets"],
      diplomes: ["PhD Développement Rural", "Master Agro-économie", "Certification PMP"]
    },
    {
      nom: "Mme Aminata TRAORE",
      poste: "Directrice Technique",
      specialite: "Agronomie",
      experience: "15 ans",
      email: "a.traore@saka-agro.ml",
      linkedin: "aminata-traore",
      photo: "👩‍🔬",
      bio: "Agronome experte en agriculture durable et innovations technologiques, spécialisée dans l'adaptation aux changements climatiques.",
      competences: ["Agronomie", "Agriculture Durable", "Innovation", "Recherche & Développement"],
      diplomes: ["PhD Agronomie", "Master Sciences du Sol", "Certification Agriculture Biologique"]
    }
  ];

  const equipeExperts: MembreEquipe[] = [
    {
      nom: "Ing. Seydou KEITA",
      poste: "Expert en Irrigation",
      specialite: "Hydraulique Agricole",
      experience: "12 ans",
      email: "s.keita@saka-agro.ml",
      linkedin: "seydou-keita",
      photo: "👨‍🔧",
      bio: "Ingénieur hydraulicien spécialisé dans les systèmes d'irrigation modernes et l'énergie solaire appliquée à l'agriculture.",
      competences: ["Irrigation", "Hydraulique", "Énergie Solaire", "Mécanisation"],
      diplomes: ["Ingénieur Hydraulique", "Master Énergies Renouvelables", "Certification Irrigation Goutte-à-Goutte"]
    },
    {
      nom: "Dr. Fatoumata COULIBALY",
      poste: "Experte en Transformation",
      specialite: "Agroalimentaire",
      experience: "10 ans",
      email: "f.coulibaly@saka-agro.ml",
      linkedin: "fatoumata-coulibaly",
      photo: "👩‍🍳",
      bio: "Spécialiste en transformation agroalimentaire et développement de chaînes de valeur, experte en normes de qualité et certification.",
      competences: ["Transformation Agroalimentaire", "Qualité", "Chaînes de Valeur", "Certification"],
      diplomes: ["PhD Sciences Alimentaires", "Master Qualité Agroalimentaire", "Certification HACCP"]
    },
    {
      nom: "M. Abdoulaye DIALLO",
      poste: "Expert en Agribusiness",
      specialite: "Économie Agricole",
      experience: "14 ans",
      email: "a.diallo@saka-agro.ml",
      linkedin: "abdoulaye-diallo",
      photo: "👨‍💻",
      bio: "Économiste agricole spécialisé dans le développement de modèles d'affaires durables et l'accès au financement pour les agriculteurs.",
      competences: ["Agribusiness", "Finance Agricole", "Études de Marché", "Business Plan"],
      diplomes: ["Master Économie Agricole", "MBA Agribusiness", "Certification Analyse Financière"]
    },
    {
      nom: "Mme Mariam SISSOKO",
      poste: "Experte en Formation",
      specialite: "Pédagogie Agricole",
      experience: "8 ans",
      email: "m.sissoko@saka-agro.ml",
      linkedin: "mariam-sissoko",
      photo: "👩‍🏫",
      bio: "Pédagogue experte en formation d'adultes, spécialisée dans le développement de programmes de formation adaptés aux réalités rurales maliennes.",
      competences: ["Formation d'Adultes", "Pédagogie", "Développement de Curriculum", "Évaluation"],
      diplomes: ["Master Pédagogie", "Licence Formation d'Adultes", "Certification E-learning"]
    }
  ];

  const departements: Departement[] = [
    {
      nom: "Conseil & Expertise",
      description: "Accompagnement technique et conseil stratégique",
      icon: "🌾",
      responsable: "Dr. Aminata TRAORE",
      membres: 8
    },
    {
      nom: "Formation & Renforcement",
      description: "Programmes de formation et développement des capacités",
      icon: "📚",
      responsable: "Mme Mariam SISSOKO",
      membres: 6
    },
    {
      nom: "Projets & Développement",
      description: "Gestion et mise en œuvre de projets agricoles",
      icon: "🚀",
      responsable: "M. Abdoulaye DIALLO",
      membres: 10
    },
    {
      nom: "Innovation & Technologie",
      description: "Recherche et développement de solutions innovantes",
      icon: "💡",
      responsable: "Ing. Seydou KEITA",
      membres: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* En-tête */}
      <section className="bg-green-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Notre Équipe
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Une équipe d'experts passionnés au service de l'agriculture malienne
            </p>
          </div>
        </div>
      </section>

      {/* Statistiques de l'équipe */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-green-600">30+</div>
              <div className="text-gray-600">Experts</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600">15+</div>
              <div className="text-gray-600">Années d'expérience moyenne</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600">4</div>
              <div className="text-gray-600">Départements</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600">12</div>
              <div className="text-gray-600">Nationalités représentées</div>
            </div>
          </div>
        </div>
      </section>

      {/* Direction */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Direction</h2>
            <p className="text-lg text-gray-600">
              L'équipe de direction qui guide la vision stratégique de Saka Agro
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {equipeDirection.map((membre: MembreEquipe, index: number) => (
              <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden">
                <div className="p-8 text-center">
                  <div className="text-6xl mb-4">{membre.photo}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{membre.nom}</h3>
                  <p className="text-green-600 font-semibold mb-2">{membre.poste}</p>
                  <p className="text-gray-600 text-sm mb-4">{membre.specialite} • {membre.experience}</p>
                  
                  <p className="text-gray-600 text-sm mb-6">{membre.bio}</p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-2">Compétences clés:</h4>
                    <div className="flex flex-wrap justify-center gap-2">
                      {membre.competences.map((comp: string, idx: number) => (
                        <span key={idx} className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                          {comp}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex justify-center space-x-4">
                    <button className="text-green-600 hover:text-green-800 transition duration-300">
                      📧 Email
                    </button>
                    <button className="text-blue-600 hover:text-blue-800 transition duration-300">
                      💼 LinkedIn
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experts */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nos Experts</h2>
            <p className="text-lg text-gray-600">
              Des spécialistes reconnus dans leurs domaines d'expertise
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {equipeExperts.map((expert: MembreEquipe, index: number) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center hover:bg-white hover:shadow-lg transition duration-300">
                <div className="text-4xl mb-4">{expert.photo}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{expert.nom}</h3>
                <p className="text-green-600 font-semibold text-sm mb-2">{expert.poste}</p>
                <p className="text-gray-600 text-sm mb-4">{expert.specialite}</p>
                
                <div className="mb-4">
                  {expert.competences.slice(0, 2).map((comp: string, idx: number) => (
                    <span key={idx} className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs mr-1 mb-1 inline-block">
                      {comp}
                    </span>
                  ))}
                </div>
                
                <div className="text-sm text-gray-500">
                  📅 {expert.experience}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Départements */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nos Départements</h2>
            <p className="text-lg text-gray-600">
              Une organisation structurée pour une expertise complète
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {departements.map((dept: Departement, index: number) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition duration-300">
                <div className="text-4xl mb-4">{dept.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{dept.nom}</h3>
                <p className="text-gray-600 text-sm mb-4">{dept.description}</p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Responsable:</span>
                    <span className="font-semibold">{dept.responsable}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Membres:</span>
                    <span className="font-semibold text-green-600">{dept.membres}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rejoindre l'équipe */}
      <section className="py-16 bg-green-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Rejoignez Notre Équipe</h2>
          <p className="text-xl text-green-100 mb-8">
            Vous partagez notre passion pour l'agriculture et l'innovation ? 
            Découvrez nos opportunités de carrière.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <button className="bg-white text-green-800 font-semibold py-3 px-8 rounded-lg hover:bg-green-50 transition duration-300">
              Voir les offres d'emploi
            </button>
            <button className="border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-green-800 transition duration-300">
              Candidature spontanée
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Equipe;