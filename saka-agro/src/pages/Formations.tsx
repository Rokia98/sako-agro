import React from 'react';

interface Formation {
  title: string;
  duree: string;
  niveau: string;
  prix: string;
  icon: string;
  description: string;
  modules: string[];
}

interface Formateur {
  nom: string;
  specialite: string;
  experience: string;
  certifications: string[];
  photo: string;
}

const Formations: React.FC = () => {
  const formations: Formation[] = [
    {
      title: "Techniques Agricoles Modernes",
      duree: "5 jours",
      niveau: "Débutant à Intermédiaire",
      prix: "75,000 FCFA",
      icon: "🌾",
      description: "Maîtrisez les techniques agricoles modernes pour améliorer vos rendements",
      modules: [
        "Préparation des sols et semis",
        "Gestion de l'irrigation",
        "Fertilisation raisonnée",
        "Protection des cultures",
        "Récolte et post-récolte"
      ]
    },
    {
      title: "Gestion d'Entreprise Agricole",
      duree: "3 jours",
      niveau: "Intermédiaire",
      prix: "50,000 FCFA",
      icon: "💼",
      description: "Développez vos compétences entrepreneuriales dans l'agriculture",
      modules: [
        "Business plan agricole",
        "Comptabilité agricole",
        "Marketing et commercialisation",
        "Gestion financière",
        "Recherche de financement"
      ]
    },
    {
      title: "Transformation Agroalimentaire",
      duree: "4 jours",
      niveau: "Intermédiaire à Avancé",
      prix: "60,000 FCFA",
      icon: "🏭",
      description: "Apprenez à transformer et valoriser vos produits agricoles",
      modules: [
        "Techniques de transformation",
        "Hygiène et sécurité alimentaire",
        "Conditionnement et emballage",
        "Normes et certifications",
        "Étude de marché"
      ]
    },
    {
      title: "Agriculture Biologique",
      duree: "6 jours",
      niveau: "Intermédiaire à Avancé",
      prix: "90,000 FCFA",
      icon: "🌱",
      description: "Maîtrisez les principes et pratiques de l'agriculture biologique",
      modules: [
        "Principes de l'agriculture bio",
        "Fertilisation organique",
        "Gestion naturelle des ravageurs",
        "Certification biologique",
        "Commercialisation des produits bio"
      ]
    },
    {
      title: "Irrigation et Gestion de l'Eau",
      duree: "4 jours",
      niveau: "Intermédiaire",
      prix: "65,000 FCFA",
      icon: "💧",
      description: "Optimisez l'utilisation de l'eau dans vos cultures",
      modules: [
        "Systèmes d'irrigation modernes",
        "Gestion de l'eau au champ",
        "Maintenance des équipements",
        "Économie d'eau",
        "Qualité de l'eau agricole"
      ]
    },
    {
      title: "Coopératives Agricoles",
      duree: "3 jours",
      niveau: "Débutant",
      prix: "45,000 FCFA",
      icon: "🤝",
      description: "Créez et gérez efficacement une coopérative agricole",
      modules: [
        "Création d'une coopérative",
        "Gouvernance coopérative",
        "Gestion financière",
        "Commercialisation collective",
        "Résolution de conflits"
      ]
    }
  ];

  const formateurs: Formateur[] = [
    {
      nom: "Dr. Amadou Diarra",
      specialite: "Agronomie et Sol",
      experience: "15 ans",
      certifications: ["PhD Agronomie", "Consultant FAO", "Expert Sol"],
      photo: "👨‍🎓"
    },
    {
      nom: "Mme Fatoumata Traoré",
      specialite: "Transformation Agroalimentaire",
      experience: "12 ans",
      certifications: ["Master Agroalimentaire", "Certification HACCP", "Expert Qualité"],
      photo: "👩‍🔬"
    },
    {
      nom: "Ing. Seydou Keita",
      specialite: "Irrigation et Hydraulique",
      experience: "10 ans",
      certifications: ["Ingénieur Hydraulique", "Expert Irrigation", "Certification Solaire"],
      photo: "👨‍💼"
    },
    {
      nom: "Dr. Mariam Coulibaly",
      specialite: "Agriculture Biologique",
      experience: "8 ans",
      certifications: ["PhD Agriculture Bio", "Certificateur Bio", "Expert Environnement"],
      photo: "👩‍🌾"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* En-tête */}
      <section className="bg-green-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Nos Formations
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Développez vos compétences avec nos programmes de formation certifiés
            </p>
          </div>
        </div>
      </section>

      {/* Catalogue des formations */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Catalogue de Formations</h2>
            <p className="text-lg text-gray-600">
              Choisissez la formation qui correspond à vos besoins
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {formations.map((formation: Formation, index: number) => (
              <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden">
                <div className="p-6">
                  <div className="text-4xl mb-4">{formation.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{formation.title}</h3>
                  <p className="text-gray-600 mb-4">{formation.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Durée:</span>
                      <span className="font-semibold">{formation.duree}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Niveau:</span>
                      <span className="font-semibold">{formation.niveau}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Prix:</span>
                      <span className="font-semibold text-green-600">{formation.prix}</span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-2">Modules:</h4>
                    <ul className="space-y-1">
                      {formation.modules.slice(0, 3).map((module: string, idx: number) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-center">
                          <span className="text-green-600 mr-2">✓</span>
                          {module}
                        </li>
                      ))}
                      {formation.modules.length > 3 && (
                        <li className="text-sm text-gray-500">
                          +{formation.modules.length - 3} autres modules
                        </li>
                      )}
                    </ul>
                  </div>

                  <button className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition duration-300 font-semibold">
                    S'inscrire
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nos formateurs */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nos Formateurs Experts</h2>
            <p className="text-lg text-gray-600">
              Une équipe d'experts reconnus dans leurs domaines
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {formateurs.map((formateur: Formateur, index: number) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
                <div className="text-6xl mb-4">{formateur.photo}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{formateur.nom}</h3>
                <p className="text-green-600 font-semibold mb-2">{formateur.specialite}</p>
                <p className="text-gray-600 text-sm mb-4">{formateur.experience} d'expérience</p>
                
                <div className="space-y-1">
                  {formateur.certifications.map((cert: string, idx: number) => (
                    <div key={idx} className="text-xs text-gray-500 bg-white px-2 py-1 rounded">
                      {cert}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modalités d'inscription */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Modalités d'Inscription</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <div className="text-4xl text-green-600 mb-4">📝</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Inscription</h3>
              <p className="text-gray-600">
                Remplissez le formulaire d'inscription en ligne ou contactez-nous directement
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <div className="text-4xl text-green-600 mb-4">💳</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Paiement</h3>
              <p className="text-gray-600">
                Réglez les frais de formation par virement, mobile money ou en espèces
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <div className="text-4xl text-green-600 mb-4">🎓</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Formation</h3>
              <p className="text-gray-600">
                Participez à la formation et recevez votre certificat à la fin
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="py-16 bg-green-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Prêt à vous former ?</h2>
          <p className="text-xl text-green-100 mb-8">
            Rejoignez nos formations et développez vos compétences agricoles
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <button className="bg-white text-green-800 font-semibold py-3 px-8 rounded-lg hover:bg-green-50 transition duration-300">
              Voir le calendrier
            </button>
            <button className="border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-green-800 transition duration-300">
              Demander un devis
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Formations;