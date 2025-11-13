import React from 'react';

interface Produit {
  nom: string;
  categorie: string;
  description: string;
  prix: string;
  unite: string;
  disponibilite: 'En stock' | 'Sur commande' | 'Rupture';
  image: string;
  caracteristiques: string[];
  fournisseur: string;
}

interface Categorie {
  nom: string;
  description: string;
  icon: string;
  count: number;
}

const Produits: React.FC = () => {
  const categories: Categorie[] = [
    {
      nom: "Semences",
      description: "Semences certifiées et améliorées",
      icon: "🌱",
      count: 25
    },
    {
      nom: "Équipements",
      description: "Matériel et équipements agricoles",
      icon: "🚜",
      count: 18
    },
    {
      nom: "Intrants",
      description: "Engrais, pesticides et amendements",
      icon: "🧪",
      count: 32
    },
    {
      nom: "Irrigation",
      description: "Systèmes et équipements d'irrigation",
      icon: "💧",
      count: 15
    }
  ];

  const produits: Produit[] = [
    {
      nom: "Semences de Riz Nérica",
      categorie: "Semences",
      description: "Variété de riz adaptée aux conditions sahéliennes, résistante à la sécheresse",
      prix: "2,500",
      unite: "FCFA/kg",
      disponibilite: "En stock",
      image: "🌾",
      caracteristiques: ["Cycle court (90-100 jours)", "Rendement 4-6 t/ha", "Résistant à la sécheresse", "Grains longs"],
      fournisseur: "INERA"
    },
    {
      nom: "Motopompe Solaire 3CV",
      categorie: "Équipements",
      description: "Motopompe alimentée par panneaux solaires pour irrigation",
      prix: "850,000",
      unite: "FCFA/unité",
      disponibilite: "Sur commande",
      image: "☀️",
      caracteristiques: ["Puissance 3CV", "Débit 15m³/h", "Hauteur 30m", "Kit solaire inclus"],
      fournisseur: "SolarTech Mali"
    },
    {
      nom: "Engrais NPK 15-15-15",
      categorie: "Intrants",
      description: "Engrais complet pour céréales et légumineuses",
      prix: "18,000",
      unite: "FCFA/sac 50kg",
      disponibilite: "En stock",
      image: "🧪",
      caracteristiques: ["NPK équilibré", "Solubilité rapide", "Usage universel", "Sac de 50kg"],
      fournisseur: "CMDT"
    },
    {
      nom: "Kit Irrigation Goutte-à-Goutte",
      categorie: "Irrigation",
      description: "Système d'irrigation localisée pour 1 hectare",
      prix: "450,000",
      unite: "FCFA/kit",
      disponibilite: "En stock",
      image: "💧",
      caracteristiques: ["Surface 1ha", "Économie d'eau 60%", "Installation facile", "Garantie 2 ans"],
      fournisseur: "IrrigaTech"
    },
    {
      nom: "Semences de Mil Sosat C88",
      categorie: "Semences",
      description: "Variété de mil précoce et productive",
      prix: "3,000",
      unite: "FCFA/kg",
      disponibilite: "En stock",
      image: "🌾",
      caracteristiques: ["Cycle 75-85 jours", "Rendement 1.5-2.5 t/ha", "Tolérant à la sécheresse", "Grains jaunes"],
      fournisseur: "ICRISAT"
    },
    {
      nom: "Décortiqueuse de Riz 1T/h",
      categorie: "Équipements",
      description: "Machine de décorticage pour petites coopératives",
      prix: "1,200,000",
      unite: "FCFA/unité",
      disponibilite: "Sur commande",
      image: "⚙️",
      caracteristiques: ["Capacité 1T/h", "Taux brisure <10%", "Moteur électrique", "Formation incluse"],
      fournisseur: "AgriMach Mali"
    },
    {
      nom: "Biofertilisant Rhizobium",
      categorie: "Intrants",
      description: "Inoculant pour légumineuses (niébé, arachide)",
      prix: "5,000",
      unite: "FCFA/sachet 1kg",
      disponibilite: "En stock",
      image: "🦠",
      caracteristiques: ["100% biologique", "Fixation azote", "Usage niébé/arachide", "Conservation 12 mois"],
      fournisseur: "BioAgri Mali"
    },
    {
      nom: "Asperseur Rotatif 360°",
      categorie: "Irrigation",
      description: "Asperseur pour irrigation par aspersion",
      prix: "25,000",
      unite: "FCFA/unité",
      disponibilite: "En stock",
      image: "🌊",
      caracteristiques: ["Rotation 360°", "Portée 15m", "Débit ajustable", "Matériau résistant"],
      fournisseur: "IrrigaPro"
    }
  ];

  const getDisponibiliteColor = (disponibilite: Produit['disponibilite']): string => {
    switch (disponibilite) {
      case 'En stock':
        return 'bg-green-100 text-green-800';
      case 'Sur commande':
        return 'bg-yellow-100 text-yellow-800';
      case 'Rupture':
        return 'bg-red-100 text-red-800';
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
              Nos Produits
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Découvrez notre gamme complète de produits et équipements agricoles
            </p>
          </div>
        </div>
      </section>

      {/* Catégories */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((categorie: Categorie, index: number) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-xl hover:bg-green-50 transition duration-300 cursor-pointer">
                <div className="text-4xl mb-3">{categorie.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{categorie.nom}</h3>
                <p className="text-sm text-gray-600 mb-2">{categorie.description}</p>
                <span className="bg-green-600 text-white px-2 py-1 rounded-full text-xs">
                  {categorie.count} produits
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Catalogue des produits */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Filtres */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-6">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Filtres</h3>
                
                {/* Par catégorie */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Catégorie</h4>
                  <div className="space-y-2">
                    {categories.map((cat: Categorie, idx: number) => (
                      <label key={idx} className="flex items-center">
                        <input type="checkbox" className="rounded border-gray-300 text-green-600 focus:ring-green-500" />
                        <span className="ml-2 text-sm text-gray-600">{cat.nom}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Par disponibilité */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Disponibilité</h4>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-green-600 focus:ring-green-500" />
                      <span className="ml-2 text-sm text-gray-600">En stock</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-green-600 focus:ring-green-500" />
                      <span className="ml-2 text-sm text-gray-600">Sur commande</span>
                    </label>
                  </div>
                </div>

                {/* Par prix */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Gamme de prix</h4>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="radio" name="prix" className="border-gray-300 text-green-600 focus:ring-green-500" />
                      <span className="ml-2 text-sm text-gray-600">0 - 50k FCFA</span>
                    </label>
                    <label className="flex items-center">
                      <input type="radio" name="prix" className="border-gray-300 text-green-600 focus:ring-green-500" />
                      <span className="ml-2 text-sm text-gray-600">50k - 500k FCFA</span>
                    </label>
                    <label className="flex items-center">
                      <input type="radio" name="prix" className="border-gray-300 text-green-600 focus:ring-green-500" />
                      <span className="ml-2 text-sm text-gray-600">500k+ FCFA</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Liste des produits */}
            <div className="lg:col-span-3">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Catalogue Produits</h2>
                <select className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent">
                  <option>Trier par pertinence</option>
                  <option>Prix croissant</option>
                  <option>Prix décroissant</option>
                  <option>Nouveautés</option>
                </select>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {produits.map((produit: Produit, index: number) => (
                  <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden">
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="text-4xl">{produit.image}</div>
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getDisponibiliteColor(produit.disponibilite)}`}>
                          {produit.disponibilite}
                        </span>
                      </div>
                      
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{produit.nom}</h3>
                      <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs mb-3 inline-block">
                        {produit.categorie}
                      </span>
                      
                      <p className="text-gray-600 text-sm mb-4">{produit.description}</p>
                      
                      <div className="mb-4">
                        <h4 className="font-semibold text-gray-900 text-sm mb-2">Caractéristiques:</h4>
                        <ul className="space-y-1">
                          {produit.caracteristiques.slice(0, 2).map((carac: string, idx: number) => (
                            <li key={idx} className="text-xs text-gray-600 flex items-center">
                              <span className="text-green-600 mr-1">•</span>
                              {carac}
                            </li>
                          ))}
                          {produit.caracteristiques.length > 2 && (
                            <li className="text-xs text-gray-500">
                              +{produit.caracteristiques.length - 2} autres
                            </li>
                          )}
                        </ul>
                      </div>
                      
                      <div className="flex items-end justify-between">
                        <div>
                          <div className="text-2xl font-bold text-green-600">
                            {parseInt(produit.prix).toLocaleString()}
                          </div>
                          <div className="text-xs text-gray-500">{produit.unite}</div>
                        </div>
                        <button className="bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition duration-300 text-sm font-semibold">
                          Commander
                        </button>
                      </div>
                      
                      <div className="mt-3 text-xs text-gray-500">
                        📦 Fournisseur: {produit.fournisseur}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services complémentaires */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Services Inclus</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚚</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Livraison</h3>
              <p className="text-gray-600 text-sm">
                Livraison gratuite pour commandes {'>'} 100k FCFA
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔧</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Installation</h3>
              <p className="text-gray-600 text-sm">
                Service d'installation pour équipements
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📚</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Formation</h3>
              <p className="text-gray-600 text-sm">
                Formation à l'utilisation incluse
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🛡️</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Garantie</h3>
              <p className="text-gray-600 text-sm">
                Garantie et SAV pour tous nos produits
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="py-16 bg-green-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Besoin d'un produit spécifique ?</h2>
          <p className="text-xl text-green-100 mb-8">
            Contactez-nous pour des commandes groupées ou des produits sur mesure
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <button className="bg-white text-green-800 font-semibold py-3 px-8 rounded-lg hover:bg-green-50 transition duration-300">
              Demander un devis
            </button>
            <button className="border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-green-800 transition duration-300">
              Catalogue complet PDF
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Produits;