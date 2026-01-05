import React, { useState } from 'react';
import { useStore } from '../../context/Store';
import { SolutionType } from '../../types';
import { ArrowRight, Check } from 'lucide-react';

const Solutions: React.FC = () => {
  const { solutions } = useStore();
  const [filter, setFilter] = useState<string>('Todos');

  const categories = ['Todos', ...Array.from(new Set(solutions.map(s => s.type)))];
  const filteredSolutions = filter === 'Todos' ? solutions : solutions.filter(s => s.type === filter);

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Nossas Soluções</h2>
        </div>

        {/* Filter */}
        <div className="mt-8 flex justify-center flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid - Adjusted to 4 columns on LG screens */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {filteredSolutions.map((solution) => (
            <div key={solution.id} className="flex flex-col rounded-lg shadow-lg overflow-hidden bg-white hover:shadow-xl transition-shadow duration-300">
              <div className="flex-shrink-0">
                <img className="h-48 w-full object-cover" src={solution.imageUrl} alt={solution.name} />
              </div>
              <div className="flex-1 bg-white p-6 flex flex-col justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-blue-600">
                    {solution.category}
                  </p>
                  <a href={`#`} className="block mt-2">
                    <p className="text-xl font-semibold text-slate-900">{solution.name}</p>
                    <p className="mt-3 text-base text-slate-500 line-clamp-3">{solution.description}</p>
                  </a>
                  <div className="mt-4">
                    <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wide">Recursos Principais</h4>
                    <ul className="mt-2 space-y-1">
                      {solution.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="flex items-start text-sm text-slate-600">
                          <Check size={16} className="text-green-500 mr-2 mt-0.5" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-6 flex items-center">
                   <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                     {solution.type}
                   </span>
                   <div className="flex-1"></div>
                   <button className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center">
                     Saiba mais <ArrowRight size={16} className="ml-1" />
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Solutions;