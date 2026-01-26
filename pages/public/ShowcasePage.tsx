import React from 'react';
import { useStore } from '../../context/Store';
import { SolutionType } from '../../types';
import { ArrowRight, Check, ExternalLink, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ShowcasePageProps {
  type: SolutionType;
  title: string;
  subtitle: string;
  heroImage: string;
}

const ShowcasePage: React.FC<ShowcasePageProps> = ({ type, title, subtitle, heroImage }) => {
  const { solutions } = useStore();

  // Filtra as soluções baseadas no tipo passado via props
  const items = solutions.filter(s => {
    if (type === SolutionType.SYSTEM) {
      return s.type === SolutionType.SYSTEM || s.type === SolutionType.AI;
    }
    return s.type === type;
  });

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={heroImage} alt={title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold bg-blue-600/20 text-blue-400 border border-blue-600/30 mb-6 uppercase tracking-widest">
              {type}
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              {title}
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              {subtitle}
            </p>
            <a href="#contact" className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold inline-flex items-center gap-2 hover:bg-blue-500 transition-all shadow-xl shadow-blue-900/50">
              Falar com Especialista <MessageSquare size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* Items Showcase */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {items.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
              <p className="text-slate-500">Novas soluções nesta categoria serão adicionadas em breve.</p>
            </div>
          ) : type === SolutionType.PARTNER ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {items.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-xl transition-all group flex flex-col items-center text-center">
                  <div className="w-full aspect-square rounded-xl overflow-hidden mb-6 bg-slate-50 flex items-center justify-center p-4">
                    <img src={item.imageUrl} alt={item.name} className="max-w-full max-h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{item.name}</h3>
                  <p className="text-slate-500 text-sm line-clamp-3 mb-4">{item.description}</p>
                  <div className="mt-auto">
                    {item.link ? (
                      <Link to={item.link} className="text-blue-600 font-bold text-sm hover:underline inline-flex items-center gap-1">
                        Ver Perfil <ExternalLink size={14} />
                      </Link>
                    ) : (
                      <a href="#contact" className="text-slate-400 font-bold text-sm hover:text-blue-600 transition-colors">
                        Saber mais
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-12">
              {items.map((item, index) => (
                <div key={item.id} id={item.id} className={`flex flex-col md:flex-row gap-8 items-center bg-white rounded-3xl p-8 shadow-sm border border-slate-100 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''} scroll-mt-24`}>
                  <div className="w-full md:w-1/2 h-64 md:h-80 rounded-2xl overflow-hidden relative group">
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide text-slate-800">
                      {item.category}
                    </div>
                  </div>
                  <div className="w-full md:w-1/2">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">{item.name}</h2>
                    <p className="text-slate-600 mb-6 text-lg leading-relaxed">{item.description}</p>

                    <div className="mb-6">
                      <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3">Principais Funcionalidades</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {item.features.map(f => (
                          <div key={f} className="flex items-center gap-2 text-slate-600 text-sm">
                            <Check size={16} className="text-blue-500 flex-shrink-0" /> {f}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      {item.link ? (
                        <Link to={item.link} className="inline-flex items-center justify-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-lg font-bold hover:bg-slate-800 transition-colors">
                          {item.buttonText || 'Ver Detalhes'} <ArrowRight size={18} />
                        </Link>
                      ) : (
                        <a href="#contact" className="inline-flex items-center justify-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-lg font-bold hover:bg-slate-800 transition-colors">
                          {item.buttonText || 'Solicitar Orçamento'} <ArrowRight size={18} />
                        </a>
                      )}
                      <span className="inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-slate-500 bg-slate-50 rounded-lg">
                        Para: {item.targetAudience}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="bg-blue-600 py-20 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Precisa de uma solução personalizada?</h2>
          <p className="text-blue-100 text-lg mb-8">Nossa equipe de consultores pode desenhar o projeto ideal para sua necessidade específica.</p>
          <Link to="/" className="bg-white text-blue-600 px-8 py-3 rounded-xl font-bold hover:bg-slate-100 transition-colors">
            Voltar para o Início
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ShowcasePage;