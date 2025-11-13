import React, { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';

interface FormData {
  nom: string;
  email: string;
  telephone: string;
  sujet: string;
  message: string;
}

interface Bureau {
  nom: string;
  adresse: string;
  telephone: string;
  email: string;
  horaires: string;
  icon: string;
}

interface FAQ {
  question: string;
  response: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    nom: '',
    email: '',
    telephone: '',
    sujet: '',
    message: ''
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>): void => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    // Logique de soumission du formulaire
    console.log('Formulaire soumis:', formData);
  };

  const bureaux: Bureau[] = [
    {
      nom: "Siège Social - Bamako",
      adresse: "Quartier Hippodrome, Rue 234, Bamako",
      telephone: "+223 20 XX XX XX",
      email: "contact@saka-agro.ml",
      horaires: "Lun-Ven: 8h00-17h30, Sam: 8h00-12h00",
      icon: "🏢"
    },
    {
      nom: "Bureau Régional - Ségou",
      adresse: "Route de Niono, Ségou",
      telephone: "+223 21 XX XX XX",
      email: "segou@saka-agro.ml",
      horaires: "Lun-Ven: 8h00-17h00",
      icon: "🏪"
    },
    {
      nom: "Antenne - Sikasso",
      adresse: "Quartier Medine, Sikasso",
      telephone: "+223 22 XX XX XX",
      email: "sikasso@saka-agro.ml",
      horaires: "Lun-Ven: 8h00-16h30",
      icon: "📍"
    }
  ];

  const faqItems: FAQ[] = [
    {
      question: "Quels sont vos délais de réponse ?",
      response: "Nous nous engageons à répondre à toutes les demandes dans les 24h ouvrables."
    },
    {
      question: "Proposez-vous des consultations gratuites ?",
      response: "Oui, nous offrons une première consultation gratuite pour évaluer vos besoins."
    },
    {
      question: "Intervenez-vous dans toutes les régions du Mali ?",
      response: "Nous couvrons tout le territoire malien grâce à notre réseau de partenaires."
    },
    {
      question: "Comment obtenir un devis personnalisé ?",
      response: "Contactez-nous avec votre projet, nous établirons un devis détaillé sous 48h."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* En-tête */}
      <section className="bg-green-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Contactez-nous
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Nous sommes à votre écoute pour répondre à toutes vos questions
            </p>
          </div>
        </div>
      </section>

      {/* Informations de contact rapide */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div className="p-4">
              <div className="text-3xl text-green-600 mb-2">📞</div>
              <div className="font-semibold text-gray-900">Téléphone</div>
              <div className="text-gray-600">+223 20 XX XX XX</div>
            </div>
            <div className="p-4">
              <div className="text-3xl text-green-600 mb-2">📧</div>
              <div className="font-semibold text-gray-900">Email</div>
              <div className="text-gray-600">contact@saka-agro.ml</div>
            </div>
            <div className="p-4">
              <div className="text-3xl text-green-600 mb-2">📍</div>
              <div className="font-semibold text-gray-900">Adresse</div>
              <div className="text-gray-600">Hippodrome, Bamako</div>
            </div>
            <div className="p-4">
              <div className="text-3xl text-green-600 mb-2">⏰</div>
              <div className="font-semibold text-gray-900">Horaires</div>
              <div className="text-gray-600">Lun-Ven 8h-17h30</div>
            </div>
          </div>
        </div>
      </section>

      {/* Formulaire de contact et bureaux */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Formulaire de contact */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Envoyez-nous un message
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      name="nom"
                      value={formData.nom}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Votre nom complet"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      name="telephone"
                      value={formData.telephone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Votre numéro de téléphone"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Adresse email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="votre@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sujet
                  </label>
                  <select
                    name="sujet"
                    value={formData.sujet}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">Sélectionnez un sujet</option>
                    <option value="conseil">Demande de conseil technique</option>
                    <option value="formation">Information sur les formations</option>
                    <option value="equipement">Achat d'équipement</option>
                    <option value="projet">Soumission de projet</option>
                    <option value="partenariat">Opportunité de partenariat</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Décrivez votre demande en détail..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition duration-300 font-semibold"
                >
                  Envoyer le message
                </button>
              </form>
            </div>

            {/* Nos bureaux */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Nos Bureaux
              </h2>
              
              <div className="space-y-6">
                {bureaux.map((bureau: Bureau, index: number) => (
                  <div key={index} className="bg-white rounded-xl shadow-lg p-6">
                    <div className="flex items-start">
                      <div className="text-3xl mr-4 mt-1">{bureau.icon}</div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">
                          {bureau.nom}
                        </h3>
                        
                        <div className="space-y-2 text-sm text-gray-600">
                          <div className="flex items-center">
                            <span className="mr-2">📍</span>
                            {bureau.adresse}
                          </div>
                          <div className="flex items-center">
                            <span className="mr-2">📞</span>
                            {bureau.telephone}
                          </div>
                          <div className="flex items-center">
                            <span className="mr-2">📧</span>
                            {bureau.email}
                          </div>
                          <div className="flex items-center">
                            <span className="mr-2">⏰</span>
                            {bureau.horaires}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Carte (placeholder) */}
              <div className="mt-8 bg-gray-200 rounded-xl p-8 text-center">
                <div className="text-4xl mb-4">🗺️</div>
                <h3 className="text-lg font-semibold text-gray-700 mb-2">
                  Localisez-nous
                </h3>
                <p className="text-gray-600 mb-4">
                  Trouvez le bureau le plus proche de chez vous
                </p>
                <button className="bg-green-600 text-white py-2 px-6 rounded-lg hover:bg-green-700 transition duration-300">
                  Ouvrir la carte
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ rapide */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Questions Fréquentes
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {faqItems.map((faq: FAQ, index: number) => (
              <div key={index}>
                <h3 className="font-semibold text-gray-900 mb-2">
                  {faq.question}
                </h3>
                <p className="text-gray-600 mb-4">
                  {faq.response}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Réseaux sociaux */}
      <section className="py-16 bg-green-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Suivez-nous</h2>
          <p className="text-green-100 mb-8">
            Restez connecté avec nous sur les réseaux sociaux
          </p>
          <div className="flex justify-center space-x-6">
            <button className="bg-green-700 hover:bg-green-600 p-3 rounded-full transition duration-300">
              <span className="text-2xl">📘</span>
            </button>
            <button className="bg-green-700 hover:bg-green-600 p-3 rounded-full transition duration-300">
              <span className="text-2xl">📸</span>
            </button>
            <button className="bg-green-700 hover:bg-green-600 p-3 rounded-full transition duration-300">
              <span className="text-2xl">🐦</span>
            </button>
            <button className="bg-green-700 hover:bg-green-600 p-3 rounded-full transition duration-300">
              <span className="text-2xl">💼</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;