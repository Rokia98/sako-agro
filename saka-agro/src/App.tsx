import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './composants/Header';
import Footer from './composants/Footer';
import Accueil from './pages/Accueil';
import Presentation from './pages/Presentation';
import Services from './pages/Services';
import Formations from './pages/Formations';
import Projets from './pages/Projets';
import Actualites from './pages/Actualites';
import Equipe from './pages/Equipe';
import Produits from './pages/Produits';
import Activites from './pages/Activites';
import Filiales from './pages/Filiales';
import Mediatheque from './pages/Mediatheque';
import Blog from './pages/Blog';
import Contact from './pages/Contact';

import './App.css';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/accueil" element={<Accueil />} />
          <Route path="/presentation" element={<Presentation />} />
          <Route path="/services" element={<Services />} />
          <Route path="/formations" element={<Formations />} />
          <Route path="/projets" element={<Projets />} />
          <Route path="/actualites" element={<Actualites />} />
          <Route path="/equipe" element={<Equipe />} />
          <Route path="/produits" element={<Produits />} />
          <Route path="/activites" element={<Activites />} />
          <Route path="/filiales" element={<Filiales />} />
          <Route path="/mediatheque" element={<Mediatheque />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* Route 404 - Page non trouvée */}
          <Route path="*" element={
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
              <div className="text-center">
                <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
                <p className="text-xl text-gray-600 mb-8">Page non trouvée</p>
                <a 
                  href="/" 
                  className="bg-green-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-green-700 transition duration-300"
                >
                  Retour à l'accueil
                </a>
              </div>
            </div>
          } />
        </Routes>
      </main>
      
      <Footer />
    </div>
  );
};

export default App;
