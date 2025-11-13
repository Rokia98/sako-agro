import React from 'react';

interface Document {
  titre: string;
  type: 'Guide' | 'Rapport' | 'Étude' | 'Manuel' | 'Présentation';
  categorie: string;
  description: string;
  datePublication: string;
  taille: string;
  telechargements: number;
  langue: 'Français' | 'Anglais' | 'Bamana';
  auteur: string;
  gratuit: boolean;
  image: string;
}

interface Video {
  titre: string;
  description: string;
  duree: string;
  datePublication: string;
  vues: number;
  categorie: string;
  miniature: string;
  url: string;
}

interface Photo {
  titre: string;
  description: string;
  date: string;
  lieu: string;
  photographe: string;
  categorie: string;
  image: string;
}

const Mediatheque: React.FC = () => {
  const documents: Document[] = [
    {
      titre: "Guide des Bonnes Pratiques en Irrigation Goutte-à-Goutte",
      type: "Guide",
      categorie: "Irrigation",
      description: "Manuel complet pour l'installation et la gestion des systèmes d'irrigation goutte-à-goutte au Mali",
      datePublication: "2024-10-15",
      taille: "2.3 MB",
      telechargements: 1250,
      langue: "Français",
      auteur: "Équipe Technique Saka Agro",
      gratuit: true,
      image: "📖"
    },
    {
      titre: "Rapport Annuel 2023 - Agriculture Durable au Mali",
      type: "Rapport",
      categorie: "Développement",
      description: "Bilan des activités et impact des projets de développement agricole durable menés en 2023",
      datePublication: "2024-03-01",
      taille: "5.7 MB",
      telechargements: 890,
      langue: "Français",
      auteur: "Direction Saka Agro",
      gratuit: true,
      image: "📊"
    },
    {
      titre: "Étude de Marché : Chaîne de Valeur Riz au Mali",
      type: "Étude",
      categorie: "Économie Agricole",
      description: "Analyse approfondie de la filière riz malienne : production, transformation, commercialisation",
      datePublication: "2024-08-20",
      taille: "4.1 MB",
      telechargements: 567,
      langue: "Français",
      auteur: "Dr. Abdoulaye Diallo",
      gratuit: false,
      image: "🌾"
    },
    {
      titre: "Manuel de Formation : Agriculture Biologique",
      type: "Manuel",
      categorie: "Formation",
      description: "Support de formation complet pour les techniques d'agriculture biologique adaptées au Sahel",
      datePublication: "2024-06-10",
      taille: "3.8 MB",
      telechargements: 2100,
      langue: "Français",
      auteur: "Dr. Mariam Coulibaly",
      gratuit: true,
      image: "🌱"
    }
  ];

  const videos: Video[] = [
    {
      titre: "Installation d'un Système d'Irrigation Solaire",
      description: "Démonstration complète de l'installation d'une pompe solaire pour l'irrigation",
      duree: "15:32",
      datePublication: "2024-10-20",
      vues: 15420,
      categorie: "Tutoriel",
      miniature: "🎬",
      url: "#"
    },
    {
      titre: "Témoignage : Réussite d'une Coopérative de Maraîchères",
      description: "Portrait de la coopérative féminine de Ségou et ses réalisations en maraîchage",
      duree: "8:45",
      datePublication: "2024-09-15",
      vues: 8950,
      categorie: "Témoignage",
      miniature: "👩‍🌾",
      url: "#"
    },
    {
      titre: "Conférence : L'Avenir de l'Agriculture au Sahel",
      description: "Présentation du Dr. Ibrahim Sangaré lors du Forum Agricole de Bamako 2024",
      duree: "45:20",
      datePublication: "2024-08-30",
      vues: 3450,
      categorie: "Conférence",
      miniature: "🎤",
      url: "#"
    }
  ];

  const photos: Photo[] = [
    {
      titre: "Formation Irrigation - Ségou",
      description: "Séance pratique d'installation de systèmes goutte-à-goutte avec les producteurs",
      date: "2024-10-12",
      lieu: "Ségou, Mali",
      photographe: "Équipe Communication",
      categorie: "Formation",
      image: "📸"
    },
    {
      titre: "Récolte de Riz Nérica - Sikasso",
      description: "Producteurs lors de la récolte de variétés améliorées de riz dans la région de Sikasso",
      date: "2024-09-25",
      lieu: "Sikasso, Mali",
      photographe: "Amadou Traoré",
      categorie: "Production",
      image: "📷"
    },
    {
      titre: "Cérémonie de Remise d'Équipements",
      description: "Distribution de matériel agricole aux coopératives bénéficiaires",
      date: "2024-08-15",
      lieu: "Koulikoro, Mali",
      photographe: "Fatoumata Keita",
      categorie: "Événement",
      image: "📹"
    }
  ];

  const getTypeColor = (type: Document['type']): string => {
    switch (type) {
      case 'Guide':
        return 'bg-blue-100 text-blue-800';
      case 'Rapport':
        return 'bg-green-100 text-green-800';
      case 'Étude':
        return 'bg-purple-100 text-purple-800';
      case 'Manuel':
        return 'bg-orange-100 text-orange-800';
      case 'Présentation':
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
              Médiathèque
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Accédez à notre collection de ressources documentaires, vidéos et photos
            </p>
          </div>
        </div>
      </section>

      {/* Statistiques médiathèque */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600">150+</div>
              <div className="text-gray-600">Documents</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600">45</div>
              <div className="text-gray-600">Vidéos</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600">500+</div>
              <div className="text-gray-600">Photos</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600">25K+</div>
              <div className="text-gray-600">Téléchargements</div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation par catégories */}
      <section className="py-8 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-white text-gray-700 px-6 py-2 rounded-full hover:bg-green-600 hover:text-white transition duration-300">
              📚 Tous les documents
            </button>
            <button className="bg-white text-gray-700 px-6 py-2 rounded-full hover:bg-blue-600 hover:text-white transition duration-300">
              🎬 Vidéos
            </button>
            <button className="bg-white text-gray-700 px-6 py-2 rounded-full hover:bg-purple-600 hover:text-white transition duration-300">
              📸 Photos
            </button>
            <button className="bg-white text-gray-700 px-6 py-2 rounded-full hover:bg-orange-600 hover:text-white transition duration-300">
              🎧 Podcasts
            </button>
          </div>
        </div>
      </section>

      {/* Section Documents */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">📚 Documents & Publications</h2>
            <select className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500">
              <option>Plus récents</option>
              <option>Plus téléchargés</option>
              <option>A-Z</option>
            </select>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {documents.map((doc: Document, index: number) => (
              <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-4xl">{doc.image}</div>
                    <div className="flex flex-col space-y-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getTypeColor(doc.type)}`}>
                        {doc.type}
                      </span>
                      {doc.gratuit ? (
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-semibold">
                          Gratuit
                        </span>
                      ) : (
                        <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs font-semibold">
                          Payant
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{doc.titre}</h3>
                  <p className="text-gray-600 text-sm mb-4">{doc.description}</p>
                  
                  <div className="space-y-2 text-xs text-gray-500 mb-4">
                    <div className="flex justify-between">
                      <span>👤 {doc.auteur}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>📅 {new Date(doc.datePublication).toLocaleDateString()}</span>
                      <span>📊 {doc.telechargements} DL</span>
                    </div>
                    <div className="flex justify-between">
                      <span>📏 {doc.taille}</span>
                      <span>🌐 {doc.langue}</span>
                    </div>
                  </div>
                  
                  <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition duration-300 text-sm font-semibold">
                    {doc.gratuit ? '⬇️ Télécharger' : '💰 Acheter'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Vidéos */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">🎬 Vidéothèque</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {videos.map((video: Video, index: number) => (
              <div key={index} className="bg-gray-50 rounded-xl overflow-hidden hover:bg-white hover:shadow-lg transition duration-300">
                <div className="aspect-w-16 aspect-h-9 bg-gray-200 flex items-center justify-center">
                  <div className="text-6xl">{video.miniature}</div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-semibold">
                      {video.categorie}
                    </span>
                    <span className="text-xs text-gray-500">⏱️ {video.duree}</span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{video.titre}</h3>
                  <p className="text-gray-600 text-sm mb-4">{video.description}</p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                    <span>📅 {new Date(video.datePublication).toLocaleDateString()}</span>
                    <span>👀 {video.vues.toLocaleString()} vues</span>
                  </div>
                  
                  <button className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition duration-300 text-sm font-semibold">
                    ▶️ Regarder
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Photos */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">📸 Galerie Photos</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {photos.map((photo: Photo, index: number) => (
              <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden">
                <div className="aspect-w-4 aspect-h-3 bg-gray-200 flex items-center justify-center">
                  <div className="text-6xl">{photo.image}</div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{photo.titre}</h3>
                  <p className="text-gray-600 text-sm mb-4">{photo.description}</p>
                  
                  <div className="space-y-1 text-xs text-gray-500">
                    <div>📍 {photo.lieu}</div>
                    <div>📅 {new Date(photo.date).toLocaleDateString()}</div>
                    <div>📷 {photo.photographe}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <button className="bg-green-600 text-white py-3 px-8 rounded-lg hover:bg-green-700 transition duration-300 font-semibold">
              Voir toute la galerie
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter et abonnements */}
      <section className="py-16 bg-green-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Restez Informé</h2>
          <p className="text-xl text-green-100 mb-8">
            Abonnez-vous pour recevoir nos dernières publications et ressources
          </p>
          
          <div className="bg-white bg-opacity-10 rounded-lg p-6 max-w-md mx-auto">
            <div className="space-y-4">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="w-full px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-300"
              />
              <div className="flex items-center text-sm">
                <input type="checkbox" className="mr-2" />
                <span>Recevoir la newsletter mensuelle</span>
              </div>
              <div className="flex items-center text-sm">
                <input type="checkbox" className="mr-2" />
                <span>Notifications nouvelles publications</span>
              </div>
              <button className="w-full bg-white text-green-800 font-semibold py-3 px-6 rounded-lg hover:bg-green-50 transition duration-300">
                S'abonner
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Mediatheque;