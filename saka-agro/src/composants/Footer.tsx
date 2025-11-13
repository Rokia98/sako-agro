import React from 'react';

interface LinkItem {
  name: string;
  href: string;
}

interface SocialLink {
  platform: string;
  icon: string;
  href: string;
}

const Footer: React.FC = () => {
  const currentYear: number = new Date().getFullYear();

  const services: string[] = [
    'Conseil Agronomique',
    'Mécanisation Agricole', 
    'Irrigation & Hydraulique',
    'Formation Agricole',
    'Gestion de Projets',
    'Transformation Agroalimentaire'
  ];

  const liens: LinkItem[] = [
    { name: 'Accueil', href: '#accueil' },
    { name: 'À Propos', href: '#apropos' },
    { name: 'Services', href: '#services' },
    { name: 'Formations', href: '#formations' },
    { name: 'Projets', href: '#projets' },
    { name: 'Contact', href: '#contact' }
  ];



  const socialLinks: SocialLink[] = [
    { platform: 'Facebook', icon: '📘', href: '#facebook' },
    { platform: 'Instagram', icon: '📸', href: '#instagram' },
    { platform: 'Twitter', icon: '🐦', href: '#twitter' },
    { platform: 'LinkedIn', icon: '💼', href: '#linkedin' }
  ];

  const handleScrollToTop = (): void => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white">
      {/* Section principale */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Informations de l'entreprise */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <h3 className="text-2xl font-bold text-white">
                🌱 Saka Agro
              </h3>
            </div>
            <p className="text-gray-300 mb-6 text-sm">
              Cabinet d'expertise agricole au service du développement rural durable au Mali. 
              Plus de 15 ans d'expérience dans l'accompagnement des producteurs.
            </p>
            
            {/* Réseaux sociaux */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href={social.href} 
                  className="bg-green-600 hover:bg-green-700 p-2 rounded-full transition duration-300"
                  aria-label={`Suivre sur ${social.platform}`}
                >
                  <span className="text-lg">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-400">Nos Services</h4>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <a href="#services" className="text-gray-300 hover:text-green-400 text-sm transition duration-300">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Liens rapides */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-400">Liens Rapides</h4>
            <ul className="space-y-2">
              {liens.map((lien, index) => (
                <li key={index}>
                  <a href={lien.href} className="text-gray-300 hover:text-green-400 text-sm transition duration-300">
                    {lien.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-400">Contact</h4>
            <div className="space-y-3 text-sm text-gray-300">
              <div className="flex items-center">
                <span className="mr-2">📍</span>
                <span>Quartier Hippodrome, Bamako, Mali</span>
              </div>
              <div className="flex items-center">
                <span className="mr-2">📞</span>
                <span>+223 20 XX XX XX</span>
              </div>
              <div className="flex items-center">
                <span className="mr-2">📧</span>
                <span>contact@saka-agro.ml</span>
              </div>
              <div className="flex items-center">
                <span className="mr-2">⏰</span>
                <span>Lun-Ven: 8h00-17h30</span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-6">
              <h5 className="font-semibold mb-2 text-green-400">Newsletter</h5>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-l-md text-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-r-md transition duration-300">
                  <span className="text-sm">📩</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Barre du bas */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="md:flex md:items-center md:justify-between">
            <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-6">
              <p className="text-gray-400 text-sm">
                © {currentYear} Saka Agro. Tous droits réservés.
              </p>
              <div className="flex space-x-4 text-sm">
                <a href="#mentions-legales" className="text-gray-400 hover:text-green-400 transition duration-300">
                  Mentions légales
                </a>
                <a href="#politique-confidentialite" className="text-gray-400 hover:text-green-400 transition duration-300">
                  Politique de confidentialité
                </a>
                <a href="#cgv" className="text-gray-400 hover:text-green-400 transition duration-300">
                  CGV
                </a>
              </div>
            </div>
            
            <div className="mt-4 md:mt-0 flex items-center space-x-2">
              <span className="text-gray-400 text-sm">Développé avec</span>
              <span className="text-red-500">❤️</span>
              <span className="text-gray-400 text-sm">au Mali</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bouton retour en haut */}
      <button 
        onClick={handleScrollToTop}
        className="fixed bottom-6 right-6 bg-green-600 hover:bg-green-700 text-white p-3 rounded-full shadow-lg transition duration-300 z-50"
        aria-label="Retour en haut"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </footer>
  );
};

export default Footer;