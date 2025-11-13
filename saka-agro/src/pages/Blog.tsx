import React, { useState } from 'react';

interface ArticleBlog {
  id: number;
  titre: string;
  contenu: string;
  resume: string;
  auteur: {
    nom: string;
    avatar: string;
    bio: string;
  };
  datePublication: string;
  dateModification?: string;
  categorie: string;
  tags: string[];
  image: string;
  tempsLecture: number;
  likes: number;
  commentaires: number;
  partages: number;
  statut: 'publié' | 'brouillon';
}

// interface Commentaire {
//   id: number;
//   articleId: number;
//   auteur: string;
//   email: string;
//   contenu: string;
//   date: string;
//   approuve: boolean;
// }

const Blog: React.FC = () => {
  const [filtreCategorie, setFiltreCategorie] = useState<string>('tous');

  const articles: ArticleBlog[] = [
    {
      id: 1,
      titre: "L'Agriculture Climato-Intelligente : Une Solution d'Avenir pour le Mali",
      contenu: "L'agriculture climato-intelligente représente une approche intégrée qui transforme et réoriente les systèmes agricoles pour soutenir efficacement la sécurité alimentaire dans un climat en mutation...",
      resume: "Découvrez comment l'agriculture climato-intelligente peut révolutionner les pratiques agricoles au Mali face aux défis du changement climatique.",
      auteur: {
        nom: "Dr. Ibrahim Sangaré",
        avatar: "👨‍🎓",
        bio: "Directeur Général de Saka Agro, expert en développement rural"
      },
      datePublication: "2024-11-10",
      categorie: "Innovation",
      tags: ["Climat", "Durabilité", "Innovation", "Mali"],
      image: "🌍",
      tempsLecture: 8,
      likes: 245,
      commentaires: 18,
      partages: 52,
      statut: "publié"
    },
    {
      id: 2,
      titre: "Réussir sa Transition vers l'Agriculture Biologique au Sahel",
      contenu: "La transition vers l'agriculture biologique nécessite une planification soigneuse et une adaptation aux conditions spécifiques du Sahel...",
      resume: "Guide pratique pour accompagner les producteurs sahéliens dans leur transition vers des pratiques agricoles biologiques rentables.",
      auteur: {
        nom: "Dr. Mariam Coulibaly",
        avatar: "👩‍🔬",
        bio: "Experte en agriculture biologique et certification"
      },
      datePublication: "2024-11-05",
      categorie: "Agriculture Biologique",
      tags: ["Bio", "Transition", "Sahel", "Certification"],
      image: "🌱",
      tempsLecture: 12,
      likes: 189,
      commentaires: 24,
      partages: 37,
      statut: "publié"
    },
    {
      id: 3,
      titre: "L'Impact des Technologies Digitales sur l'Agriculture Malienne",
      contenu: "Les technologies digitales révolutionnent l'agriculture malienne, de la météorologie de précision aux applications mobiles de conseil agricole...",
      resume: "Analyse de l'adoption et de l'impact des outils numériques dans la transformation du secteur agricole malien.",
      auteur: {
        nom: "Ing. Seydou Keita",
        avatar: "👨‍💻",
        bio: "Expert en technologies agricoles et innovation digitale"
      },
      datePublication: "2024-10-28",
      categorie: "Technologie",
      tags: ["Digital", "Innovation", "AgTech", "Mobile"],
      image: "📱",
      tempsLecture: 10,
      likes: 156,
      commentaires: 15,
      partages: 43,
      statut: "publié"
    },
    {
      id: 4,
      titre: "Gestion Durable des Ressources en Eau pour l'Agriculture",
      contenu: "La gestion efficace de l'eau devient cruciale dans un contexte de raréfaction des ressources hydriques...",
      resume: "Stratégies et techniques pour optimiser l'utilisation de l'eau en agriculture dans les régions semi-arides.",
      auteur: {
        nom: "Dr. Aminata Traoré",
        avatar: "👩‍🌾",
        bio: "Directrice Technique, spécialiste en gestion des ressources naturelles"
      },
      datePublication: "2024-10-20",
      categorie: "Gestion de l'Eau",
      tags: ["Eau", "Irrigation", "Durabilité", "Gestion"],
      image: "💧",
      tempsLecture: 15,
      likes: 198,
      commentaires: 31,
      partages: 28,
      statut: "publié"
    }
  ];

  const categories = [
    'tous',
    'Innovation',
    'Agriculture Biologique', 
    'Technologie',
    'Gestion de l\'Eau',
    'Formation',
    'Économie Agricole'
  ];

  const articlesFiltres = filtreCategorie === 'tous' 
    ? articles 
    : articles.filter(article => article.categorie === filtreCategorie);

  const articlesRecents = articles.slice(0, 3);
  const tagsPopulaires = ['Innovation', 'Durabilité', 'Mali', 'Bio', 'Climat', 'Technologie'];

  const getCategorieColor = (categorie: string): string => {
    const colors: Record<string, string> = {
      'Innovation': 'bg-blue-100 text-blue-800',
      'Agriculture Biologique': 'bg-green-100 text-green-800',
      'Technologie': 'bg-purple-100 text-purple-800',
      'Gestion de l\'Eau': 'bg-cyan-100 text-cyan-800',
      'Formation': 'bg-orange-100 text-orange-800',
      'Économie Agricole': 'bg-yellow-100 text-yellow-800'
    };
    return colors[categorie] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* En-tête */}
      <section className="bg-green-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Blog Saka Agro
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Actualités, analyses et conseils d'experts sur l'agriculture durable au Mali
            </p>
          </div>
        </div>
      </section>

      {/* Filtres par catégorie */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((categorie: string, index: number) => (
              <button
                key={index}
                onClick={() => setFiltreCategorie(categorie)}
                className={`px-6 py-2 rounded-full transition duration-300 ${
                  filtreCategorie === categorie
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-green-100'
                }`}
              >
                {categorie === 'tous' ? 'Tous les articles' : categorie}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Article en vedette */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-green-600 to-green-800 rounded-xl text-white p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                  Article en vedette
                </span>
                <h2 className="text-3xl font-bold mb-4">{articles[0].titre}</h2>
                <p className="text-green-100 mb-6">{articles[0].resume}</p>
                <div className="flex items-center space-x-6 text-sm mb-6">
                  <div className="flex items-center">
                    <span className="mr-2">{articles[0].auteur.avatar}</span>
                    <span>{articles[0].auteur.nom}</span>
                  </div>
                  <span>📅 {new Date(articles[0].datePublication).toLocaleDateString()}</span>
                  <span>⏱️ {articles[0].tempsLecture} min</span>
                </div>
                <button className="bg-white text-green-800 font-semibold py-3 px-6 rounded-lg hover:bg-green-50 transition duration-300">
                  Lire l'article
                </button>
              </div>
              <div className="text-center">
                <div className="text-8xl mb-4">{articles[0].image}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Liste des articles */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Articles principaux */}
            <div className="lg:col-span-2">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900">
                  Derniers Articles ({articlesFiltres.length})
                </h2>
                <select className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500">
                  <option>Plus récents</option>
                  <option>Plus populaires</option>
                  <option>Plus commentés</option>
                </select>
              </div>
              
              <div className="space-y-8">
                {articlesFiltres.map((article: ArticleBlog) => (
                  <article key={article.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden">
                    <div className="p-6">
                      <div className="flex items-start space-x-6">
                        <div className="text-4xl">{article.image}</div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategorieColor(article.categorie)}`}>
                              {article.categorie}
                            </span>
                            <span className="text-sm text-gray-500">
                              📅 {new Date(article.datePublication).toLocaleDateString()}
                            </span>
                          </div>
                          
                          <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-green-600 cursor-pointer">
                            {article.titre}
                          </h3>
                          
                          <p className="text-gray-600 mb-4">{article.resume}</p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <div className="flex items-center">
                                <span className="mr-1">{article.auteur.avatar}</span>
                                <span>{article.auteur.nom}</span>
                              </div>
                              <span>⏱️ {article.tempsLecture} min</span>
                            </div>
                            
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span>👍 {article.likes}</span>
                              <span>💬 {article.commentaires}</span>
                              <span>📤 {article.partages}</span>
                            </div>
                          </div>
                          
                          <div className="flex flex-wrap gap-2 mt-4">
                            {article.tags.map((tag: string, idx: number) => (
                              <span key={idx} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              
              {/* Articles récents */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-6">📰 Articles Récents</h3>
                <div className="space-y-4">
                  {articlesRecents.map((article: ArticleBlog) => (
                    <div key={`recent-${article.id}`} className="flex space-x-3">
                      <div className="text-2xl">{article.image}</div>
                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm mb-1 hover:text-green-600 cursor-pointer">
                          {article.titre}
                        </h4>
                        <div className="text-xs text-gray-500">
                          📅 {new Date(article.datePublication).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags populaires */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-6">🏷️ Tags Populaires</h3>
                <div className="flex flex-wrap gap-2">
                  {tagsPopulaires.map((tag: string, index: number) => (
                    <button key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-green-100 hover:text-green-800 transition duration-300">
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Newsletter */}
              <div className="bg-green-800 text-white rounded-xl p-6">
                <h3 className="text-lg font-bold mb-4">📧 Newsletter</h3>
                <p className="text-green-100 text-sm mb-4">
                  Recevez nos derniers articles directement dans votre boîte mail
                </p>
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="Votre email"
                    className="w-full px-4 py-2 rounded-lg text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-green-300"
                  />
                  <button className="w-full bg-white text-green-800 font-semibold py-2 px-4 rounded-lg hover:bg-green-50 transition duration-300 text-sm">
                    S'abonner
                  </button>
                </div>
              </div>

              {/* Réseaux sociaux */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-6">🌐 Suivez-nous</h3>
                <div className="space-y-3">
                  <a href="#" className="flex items-center p-2 bg-blue-50 rounded-lg hover:bg-blue-100 transition duration-300">
                    <span className="text-xl mr-3">📘</span>
                    <span className="font-semibold text-blue-800">Facebook</span>
                  </a>
                  <a href="#" className="flex items-center p-2 bg-sky-50 rounded-lg hover:bg-sky-100 transition duration-300">
                    <span className="text-xl mr-3">🐦</span>
                    <span className="font-semibold text-sky-800">Twitter</span>
                  </a>
                  <a href="#" className="flex items-center p-2 bg-blue-50 rounded-lg hover:bg-blue-100 transition duration-300">
                    <span className="text-xl mr-3">💼</span>
                    <span className="font-semibold text-blue-800">LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to action pour les auteurs */}
      <section className="py-16 bg-green-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Contribuez au Blog</h2>
          <p className="text-xl text-green-100 mb-8">
            Vous êtes expert en agriculture ? Partagez vos connaissances avec notre communauté
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <button className="bg-white text-green-800 font-semibold py-3 px-8 rounded-lg hover:bg-green-50 transition duration-300">
              Proposer un article
            </button>
            <button className="border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-green-800 transition duration-300">
              Devenir contributeur
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;