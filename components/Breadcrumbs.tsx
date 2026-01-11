
import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbsProps {
  paths: { name: string; id: string }[];
  onNavigate: (id: string) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ paths, onNavigate }) => {
  return (
    <nav className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-gray-400 mb-8 overflow-x-auto whitespace-nowrap pb-2">
      <button 
        onClick={() => onNavigate('home')}
        className="flex items-center hover:text-indigo-600 transition-colors"
      >
        <Home size={12} className="mr-1" />
        HOME
      </button>
      {paths.map((path, index) => (
        <React.Fragment key={path.id}>
          <ChevronRight size={10} className="text-gray-300" />
          <button 
            onClick={() => onNavigate(path.id)}
            className={`hover:text-indigo-600 transition-colors ${index === paths.length - 1 ? 'text-indigo-600' : ''}`}
          >
            {path.name}
          </button>
        </React.Fragment>
      ))}
    </nav>
  );
};
