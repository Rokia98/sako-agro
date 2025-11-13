import React from 'react';

interface Article {
  id: number;
  titre: string;
  date: string;
  auteur: string;
  categorie: string;
  image: string;
  resume: string;
  contenu: string;
}

interface Actualite {
  id: number;
  titre: string;
  date: string;
  type: 'communique' | 'evenement' | 'partenariat' | 'prix';
  urgent: boolean;
  resume: string;
}

const Actualites: React.FC = () => {
  const actualites: Actualite[] = [
    {
      id: 1,
      titre: "Lancement du Programme National d'Irrigation Solaire",
      date: "15 Novembre 2024",
      type: "communique",
      urgent: true,
      resume: "Saka Agro annonce le lancement d'un ambitieux programme d'installation de 500 systèmes d'irrigation solaire..."
    },
    {
      id: 2,
      titre: "Partenariat Stratégique avec la Banque Mondiale",
      date: "10 Novembre 2024",
      type: "partenariat",
      urgent: false,
      resume: "Signature d'un accord de partenariat pour le développement de l'agriculture durable au Mali..."
    },
    {
      id: 3,
      titre: "Formation Gratuite en Agriculture Biologique - Décembre 2024",
      date: "08 Novembre 2024",
      type: "evenement",
      urgent: false,
      resume: "Inscription ouverte pour notre formation gratuite destinée aux jeunes agriculteurs..."
    },
    {
      id: 4,
      titre: "Prix d'Excellence en Innovation Agricole 2024",
      date: "05 Novembre 2024",
      type: "prix",
      urgent: false,
      resume: "Saka Agro reçoit le Prix d'Excellence pour son innovation dans le secteur agricole malien..."
    }
  ];

  const articles: Article[] = [
    {
      id: 1,
      titre: "L'Impact de l'Irrigation Solaire sur les Rendements Agricoles",
      date: "12 Novembre 2024",
      auteur: "Dr. Amadou Diarra",
      categorie: "Innovation",
      image: "🌞",
      resume: "Une étude approfondie sur les bénéfices de l'irrigation solaire dans le contexte malien...",
      contenu: "Article détaillé sur l'irrigation solaire..."
    },
    {
      id: 2,
      titre: "Techniques de Conservation des Sols en Zone Sahélienne",
      date: "08 Novembre 2024",
      auteur: "Ing. Fatoumata Traoré",
      categorie: "Agronomie",
      image: "🌾",
      resume: "Les meilleures pratiques pour préserver la fertilité des sols dans les régions arides...",
      contenu: "Article sur la conservation des sols..."
    },
    {
      id: 3,
      titre: "Agriculture Climato-Intelligente : L'Avenir du Mali",
      date: "05 Novembre 2024",
      auteur: "Dr. Seydou Keita",
      categorie: "Environnement",
      image: "🌍",
      resume: "Comment l'agriculture climato-intelligente peut transformer le secteur agricole malien...",
      contenu: "Article sur l'agriculture climato-intelligente..."
    }
  ];

  const getTypeColor = (type: Actualite['type']): string => {
    switch (type) {
      case 'communique':
        return 'bg-blue-100 text-blue-800';
      case 'evenement':
        return 'bg-green-100 text-green-800';
      case 'partenariat':
        return 'bg-purple-100 text-purple-800';
      case 'prix':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeLabel = (type: Actualite['type']): string => {
    switch (type) {
      case 'communique':
        return 'Communiqué';
      case 'evenement':
        return 'Événement';
      case 'partenariat':
        return 'Partenariat';
      case 'prix':
        return 'Récompense';
      default:
        return 'Actualité';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* En-tête */}
      <section className="bg-green-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Actualités
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Restez informé des dernières nouvelles et développements de Saka Agro
            </p>
          </div>
        </div>
      </section>

      {/* Actualités urgentes */}
      <section className="py-8 bg-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {actualites.filter(actualite => actualite.urgent).map((actualite: Actualite) => (
            <div key={actualite.id} className="bg-white border-l-4 border-red-500 rounded-lg p-6 shadow-lg">
              <div className="flex items-start">
                <div className="text-2xl mr-4">🚨</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-xl font-bold text-gray-900">{actualite.titre}</h2>
                    <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs font-semibold">
                      URGENT
                    </span>
                  </div>
                  <p className="text-gray-600 mb-2">{actualite.resume}</p>
                  <div className="text-sm text-gray-500">
                    📅 {actualite.date}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Toutes les actualités */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Liste des actualités */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Dernières Actualités</h2>
              
              <div className="space-y-6">
                {actualites.map((actualite: Actualite) => (
                  <div key={actualite.id} className="bg-white rounded-lg shadow-lg hover:shadow-xl transition duration-300 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(actualite.type)}`}>
                          {getTypeLabel(actualite.type)}
                        </span>
                        {actualite.urgent && (
                          <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs font-semibold">
                            URGENT
                          </span>
                        )}
                      </div>
                      <span className="text-sm text-gray-500">{actualite.date}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{actualite.titre}</h3>
                    <p className="text-gray-600 mb-4">{actualite.resume}</p>
                    
                    <div className="flex items-center justify-between">
                      <button className="text-green-600 font-semibold hover:text-green-800 transition duration-300">
                        Lire la suite →
                      </button>
                      <div className="flex space-x-2">
                        <button className="text-gray-500 hover:text-green-600 transition duration-300">
                          📤 Partager
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              
              {/* Articles techniques */}
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Articles Techniques</h3>
                
                <div className="space-y-4">
                  {articles.map((article: Article) => (
                    <div key={article.id} className="border-b border-gray-200 pb-4 last:border-b-0">
                      <div className="flex items-start space-x-3">
                        <div className="text-2xl">{article.image}</div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 text-sm mb-1">{article.titre}</h4>
                          <p className="text-xs text-gray-600 mb-2">{article.resume}</p>
                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <span>👤 {article.auteur}</span>
                            <span>📅 {article.date}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <button className="w-full mt-4 text-green-600 font-semibold hover:text-green-800 transition duration-300">
                  Voir tous les articles →
                </button>
              </div>

              {/* Newsletter */}
              <div className="bg-green-800 text-white rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4">📧 Newsletter</h3>
                <p className="text-green-100 mb-4">
                  Recevez nos actualités directement dans votre boîte mail
                </p>
                
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="Votre adresse email"
                    className="w-full px-4 py-2 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-300"
                  />
                  <button className="w-full bg-white text-green-800 font-semibold py-2 px-4 rounded-lg hover:bg-green-50 transition duration-300">
                    S'abonner
                  </button>
                </div>
              </div>

              {/* Réseaux sociaux */}
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">🌐 Suivez-nous</h3>
                
                <div className="space-y-3">
                  <a href="#" className="flex items-center p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition duration-300">
                    <span className="text-2xl mr-3">📘</span>
                    <div>
                      <div className="font-semibold text-blue-800">Facebook</div>
                      <div className="text-sm text-blue-600">2.5K abonnés</div>
                    </div>
                  </a>
                  
                  <a href="#" className="flex items-center p-3 bg-pink-50 rounded-lg hover:bg-pink-100 transition duration-300">
                    <span className="text-2xl mr-3">📸</span>
                    <div>
                      <div className="font-semibold text-pink-800">Instagram</div>
                      <div className="text-sm text-pink-600">1.8K abonnés</div>
                    </div>
                  </a>
                  
                  <a href="#" className="flex items-center p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition duration-300">
                    <span className="text-2xl mr-3">💼</span>
                    <div>
                      <div className="font-semibold text-blue-800">LinkedIn</div>
                      <div className="text-sm text-blue-600">950 abonnés</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Actualites;