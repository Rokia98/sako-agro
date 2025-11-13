import React from 'react';

// Types pour les props
interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: string;
  shadow?: string;
  rounded?: string;
  background?: string;
}

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  features?: string[];
  buttonText?: string;
  onButtonClick?: () => void;
  price?: string;
  badge?: string;
}

interface TeamCardProps {
  name: string;
  position: string;
  image: string;
  bio?: string;
  skills?: string[];
  contact?: string;
  social?: {
    linkedin?: string;
    twitter?: string;
  };
}

interface ProjectCardProps {
  title: string;
  client: string;
  period: string;
  status: string;
  description: string;
  image: string;
  results?: string[];
  tags?: string[];
}

interface NewsCardProps {
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  image: string;
  readTime?: string;
  onReadMore?: () => void;
}

interface StatCardProps {
  number: string;
  label: string;
  icon: string;
  color?: string;
  trend?: 'up' | 'down' | 'stable';
  trendValue?: string;
}

interface ProductCardProps {
  name: string;
  price: string;
  description: string;
  image: string;
  features?: string[];
  onAddToCart?: () => void;
  onViewDetails?: () => void;
  discount?: number;
  inStock?: boolean;
}

// Composant Card de base
const Card: React.FC<CardProps> = ({ 
  children, 
  className = "", 
  hover = true, 
  padding = "p-6",
  shadow = "shadow-lg",
  rounded = "rounded-xl",
  background = "bg-white"
}) => {
  return (
    <div className={`
      ${background} 
      ${rounded} 
      ${shadow} 
      ${padding} 
      ${hover ? 'hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1' : ''} 
      ${className}
    `}>
      {children}
    </div>
  );
};

// Card pour les services
export const ServiceCard: React.FC<ServiceCardProps> = ({ 
  title, 
  description, 
  icon, 
  features = [], 
  buttonText = "En savoir plus",
  onButtonClick,
  price,
  badge
}) => {
  return (
    <Card className="group cursor-pointer relative">
      {badge && (
        <div className="absolute -top-3 -right-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
          {badge}
        </div>
      )}
      
      <div className="text-center mb-6">
        <div className="text-5xl mb-4 group-hover:scale-110 transition duration-300">
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-3">{title}</h3>
        {price && (
          <div className="text-3xl font-bold text-green-600 mb-2">{price}</div>
        )}
        <p className="text-gray-600">{description}</p>
      </div>

      {features.length > 0 && (
        <div className="mb-6">
          <ul className="space-y-2">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center text-sm text-gray-600">
                <span className="text-green-600 mr-2">✓</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      )}

      <button 
        onClick={onButtonClick}
        className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition duration-300 font-semibold"
      >
        {buttonText}
      </button>
    </Card>
  );
};

// Card pour les membres d'équipe
export const TeamCard: React.FC<TeamCardProps> = ({ 
  name, 
  position, 
  image, 
  bio, 
  skills = [], 
  contact,
  social = {}
}) => {
  return (
    <Card className="text-center group">
      <div className="mb-6">
        <div className="text-6xl mb-4 group-hover:scale-110 transition duration-300">
          {image}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{name}</h3>
        <div className="text-green-600 font-semibold mb-4">{position}</div>
        {bio && <p className="text-gray-600 text-sm">{bio}</p>}
      </div>

      {skills.length > 0 && (
        <div className="mb-6">
          <div className="flex flex-wrap justify-center gap-1">
            {skills.map((skill, index) => (
              <span 
                key={index}
                className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {contact && (
        <div className="text-sm text-gray-600 mb-4">
          📧 {contact}
        </div>
      )}

      {Object.keys(social).length > 0 && (
        <div className="flex justify-center space-x-3">
          {social.linkedin && (
            <button className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition duration-300">
              💼
            </button>
          )}
          {social.twitter && (
            <button className="bg-blue-400 text-white p-2 rounded-full hover:bg-blue-500 transition duration-300">
              🐦
            </button>
          )}
        </div>
      )}
    </Card>
  );
};

// Card pour les projets
export const ProjectCard: React.FC<ProjectCardProps> = ({ 
  title, 
  client, 
  period, 
  status, 
  description, 
  image, 
  results = [],
  tags = []
}) => {
  const getStatusColor = (status: string): string => {
    switch (status?.toLowerCase()) {
      case 'terminé': return 'bg-green-500';
      case 'en cours': return 'bg-yellow-500';
      case 'planifié': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <Card>
      <div className="flex items-start justify-between mb-4">
        <div className="text-4xl">{image}</div>
        <div className={`${getStatusColor(status)} text-white px-3 py-1 rounded-full text-xs font-semibold`}>
          {status}
        </div>
      </div>

      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      
      <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-gray-600">
        <div>
          <span className="font-semibold">Client:</span> {client}
        </div>
        <div>
          <span className="font-semibold">Période:</span> {period}
        </div>
      </div>

      <p className="text-gray-600 mb-4">{description}</p>

      {results.length > 0 && (
        <div className="mb-4">
          <h4 className="font-semibold text-gray-900 mb-2">Résultats:</h4>
          <ul className="space-y-1">
            {results.map((result, index) => (
              <li key={index} className="text-sm text-gray-600 flex items-start">
                <span className="text-green-600 mr-2 mt-1">•</span>
                {result}
              </li>
            ))}
          </ul>
        </div>
      )}

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {tags.map((tag, index) => (
            <span 
              key={index}
              className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </Card>
  );
};

// Card pour les actualités/articles
export const NewsCard: React.FC<NewsCardProps> = ({ 
  title, 
  excerpt, 
  date, 
  author, 
  category, 
  image, 
  readTime,
  onReadMore 
}) => {
  const getCategoryColor = (category: string): string => {
    const colors: Record<string, string> = {
      'Annonce': 'bg-blue-500',
      'Formation': 'bg-green-500',
      'Projet': 'bg-purple-500',
      'Innovation': 'bg-orange-500',
      'Actualité': 'bg-red-500'
    };
    return colors[category] || 'bg-gray-500';
  };

  return (
    <Card className="group cursor-pointer" hover={true}>
      <div className="flex items-center justify-between mb-4">
        <div className="text-4xl">{image}</div>
        <div className={`${getCategoryColor(category)} text-white px-3 py-1 rounded-full text-xs font-semibold`}>
          {category}
        </div>
      </div>

      <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-green-600 transition duration-300">
        {title}
      </h3>
      
      <p className="text-gray-600 mb-4 text-sm line-clamp-3">{excerpt}</p>
      
      <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
        <div>
          <span className="font-medium">Par {author}</span>
          <span className="mx-2">•</span>
          <span>{date}</span>
        </div>
        {readTime && <span>⏱️ {readTime}</span>}
      </div>
      
      <button 
        onClick={onReadMore}
        className="text-green-600 font-semibold text-sm hover:text-green-800 transition duration-300"
      >
        Lire la suite →
      </button>
    </Card>
  );
};

// Card pour les statistiques
export const StatCard: React.FC<StatCardProps> = ({ 
  number, 
  label, 
  icon, 
  color = "text-green-600",
  trend,
  trendValue 
}) => {
  return (
    <Card className="text-center" background="bg-gradient-to-br from-white to-gray-50">
      <div className="text-4xl mb-4">{icon}</div>
      <div className={`text-3xl md:text-4xl font-bold ${color} mb-2`}>
        {number}
      </div>
      <div className="text-gray-600 font-medium mb-2">{label}</div>
      
      {trend && (
        <div className={`text-sm flex items-center justify-center ${
          trend === 'up' ? 'text-green-500' : trend === 'down' ? 'text-red-500' : 'text-gray-500'
        }`}>
          <span className="mr-1">
            {trend === 'up' ? '↗️' : trend === 'down' ? '↘️' : '➡️'}
          </span>
          {trendValue}
        </div>
      )}
    </Card>
  );
};

// Card produit
export const ProductCard: React.FC<ProductCardProps> = ({ 
  name, 
  price, 
  description, 
  image, 
  features = [], 
  onAddToCart,
  onViewDetails,
  discount,
  inStock = true
}) => {
  return (
    <Card className="group relative">
      {discount && (
        <div className="absolute -top-3 -right-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
          -{discount}%
        </div>
      )}
      
      <div className="text-center mb-4">
        <div className="text-5xl mb-4 group-hover:scale-110 transition duration-300">
          {image}
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">{name}</h3>
        <div className="text-2xl font-bold text-green-600 mb-2">{price}</div>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>

      {features.length > 0 && (
        <div className="mb-4">
          <ul className="space-y-1">
            {features.map((feature, index) => (
              <li key={index} className="text-xs text-gray-600 flex items-center">
                <span className="text-green-600 mr-2">✓</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex gap-2">
        <button 
          onClick={onViewDetails}
          className="flex-1 border-2 border-green-600 text-green-600 py-2 px-3 rounded-lg hover:bg-green-50 transition duration-300 text-sm font-semibold"
        >
          Détails
        </button>
        <button 
          onClick={onAddToCart}
          disabled={!inStock}
          className={`flex-1 py-2 px-3 rounded-lg text-sm font-semibold transition duration-300 ${
            inStock 
              ? 'bg-green-600 text-white hover:bg-green-700' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {inStock ? 'Commander' : 'Rupture'}
        </button>
      </div>
    </Card>
  );
};

export default Card;