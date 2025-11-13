import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface MenuItem {
  name: string;
  href: string;
  icon: string;
}

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const toggleMenu = (): void => {
    setIsMenuOpen(!isMenuOpen);
  };

  const location = useLocation();
  
  const menuItems: MenuItem[] = [
    { name: 'Accueil', href: '/', icon: '🏠' },
    { name: 'Présentation', href: '/presentation', icon: 'ℹ️' },
    { name: 'Services', href: '/services', icon: '🛠️' },
    { name: 'Formations', href: '/formations', icon: '📚' },
    { name: 'Projets', href: '/projets', icon: '📋' },
    { name: 'Équipe', href: '/equipe', icon: '👥' },
    { name: 'Produits', href: '/produits', icon: '🛒' },
    { name: 'Actualités', href: '/actualites', icon: '📰' },
    { name: 'Activités', href: '/activites', icon: '🎯' },
    { name: 'Filiales', href: '/filiales', icon: '🌍' },
    { name: 'Médiathèque', href: '/mediatheque', icon: '📚' },
    { name: 'Blog', href: '/blog', icon: '✍️' },
    { name: 'Contact', href: '/contact', icon: '📞' }
  ];

  return (
    <header className="bg-green-800 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-white">
                🌱 Saka Agro
              </h1>
            </div>
          </div>

          {/* Navigation Desktop */}
          <nav className="hidden lg:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {menuItems.slice(0, 5).map((item, index) => (
                <Link
                  key={index}
                  to={item.href}
                  className={`${
                    location.pathname === item.href 
                      ? 'text-white bg-green-700' 
                      : 'text-green-200 hover:text-white hover:bg-green-700'
                  } px-3 py-2 rounded-md text-sm font-medium transition duration-300 ease-in-out`}
                >
                  {item.name}
                </Link>
              ))}
              
              {/* Dropdown Menu */}
              <div className="relative group">
                <button className="text-green-200 hover:text-white hover:bg-green-700 px-3 py-2 rounded-md text-sm font-medium transition duration-300 ease-in-out flex items-center">
                  Plus
                  <svg className="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                  <div className="py-1">
                    {menuItems.slice(5, 9).map((item, index) => (
                      <Link
                        key={index}
                        to={item.href}
                        className={`block px-4 py-2 text-sm transition-colors ${
                          location.pathname === item.href
                            ? 'bg-green-50 text-green-800'
                            : 'text-gray-700 hover:bg-green-50 hover:text-green-800'
                        }`}
                      >
                        <span className="mr-2">{item.icon}</span>
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              
              <Link
                to="/contact"
                className="bg-green-600 text-white hover:bg-green-500 px-4 py-2 rounded-md text-sm font-medium transition duration-300 ease-in-out shadow-md"
              >
                Contact
              </Link>
            </div>
          </nav>

          {/* Bouton menu mobile */}
          <div className="lg:hidden">
            <button
              onClick={toggleMenu}
              className="bg-green-700 inline-flex items-center justify-center p-2 rounded-md text-green-200 hover:text-white hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              aria-expanded="false"
            >
              <span className="sr-only">Ouvrir le menu principal</span>
              {/* Icône hamburger */}
              <svg
                className={`${isMenuOpen ? 'hidden' : 'block'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
              {/* Icône fermeture */}
              <svg
                className={`${isMenuOpen ? 'block' : 'hidden'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Menu mobile */}
      <div className={`lg:hidden ${isMenuOpen ? 'block' : 'hidden'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-green-900">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              to={item.href}
              className={`${
                location.pathname === item.href 
                  ? 'text-white bg-green-700' 
                  : 'text-green-200 hover:bg-green-700 hover:text-white'
              } block px-3 py-2 rounded-md text-base font-medium transition duration-300 ease-in-out`}
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="mr-2">{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;