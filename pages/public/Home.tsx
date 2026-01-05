import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/Store';
import { SolutionType } from '../../types';
import { ArrowRight, CheckCircle, Instagram, ExternalLink } from 'lucide-react';
import LeadForm from '../../components/LeadForm';

const Home: React.FC = () => {
  const { solutions, siteSettings, instagramPosts } = useStore();
  const instaUser = siteSettings.instagramHandle.replace('@', '');

  // Categorias para exibir na Home (na ordem do menu)
  const displayCategories = [
    { type: SolutionType.AUTOMATION, title: 'Automação', link: '/automation' },
    { type: SolutionType.SYSTEM, title: 'Sistemas de Gestão', link: '/systems' },
    { type: SolutionType.AI, title: 'Inteligência Artificial', link: '/ai' },
    { type: SolutionType.ENERGY, title: 'Energia', link: '/energy' },
    { type: SolutionType.PARTNER, title: 'Nossos Parceiros', link: '/partners' },
    { type: SolutionType.CONSULTING, title: 'Consultoria', link: '/consulting' },
  ];


  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden bg-white">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-[0.03] pointer-events-none">
          <svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <path d="M0,1000 C300,800 400,600 500,500 C600,400 700,200 1000,0" stroke="currentColor" strokeWidth="2" fill="none" className="text-blue-600" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-8">
              <span className="text-slate-900">Automatizamos</span> <span className="text-slate-500">sua</span> <span className="text-blue-600">Empresa</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-500 leading-relaxed font-medium mb-10 px-4">
              Conectamos soluções de automação, sistemas, IA, energia, consultoria e<br />
              parcerias para levar seu negócio ao próximo nível.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <a href="#contact" className="w-full sm:w-auto flex items-center justify-center px-10 py-4 border border-transparent text-lg font-bold rounded-full text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-xl shadow-blue-200">
                Fale com a gente
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-8 pb-4">
        <h2 className="text-3xl font-extrabold text-slate-900">O que oferecemos?</h2>
      </div>

      <div className="space-y-10 pb-24">
        {displayCategories.map((category) => {
          const items = solutions.filter(s => s.type === category.type).slice(0, 4);
          if (items.length === 0) return null;

          return (
            <section key={category.type} className="border-t border-slate-100 pt-10 first:border-none first:pt-4">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-6">
                  <Link to={category.link} className="group inline-block">
                    <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block mb-1">{category.type}</span>
                    <h2 className="text-xl md:text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors flex items-center gap-2">
                      {category.title}
                      <ArrowRight size={20} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-blue-600" />
                    </h2>
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {items.map((item) => (
                    <Link
                      key={item.id}
                      to={`${category.link}#${item.id}`}
                      className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col group"
                    >
                      <div className="h-32 overflow-hidden relative">
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-2 left-2">
                          <span className="bg-slate-900/80 backdrop-blur text-white text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded">
                            {item.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-3 flex flex-col flex-1">
                        <h3 className="text-sm font-bold text-slate-900 mb-1 line-clamp-1 group-hover:text-blue-600 transition-colors">
                          {item.name}
                        </h3>
                        <p className="text-slate-500 text-xs line-clamp-2 mb-3 flex-1 leading-snug">
                          {item.description}
                        </p>

                        <div className="pt-2 border-t border-slate-50">
                          <span className="text-[9px] text-blue-600 font-bold flex items-center">
                            Saiba mais <ArrowRight size={8} className="ml-1" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Lead Capture Form */}
      <section id="contact" className="bg-slate-900 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-white">
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6">Vamos construir algo incrível?</h2>
              <p className="text-slate-400 text-lg mb-10 leading-relaxed">
                Nossa equipe de especialistas está pronta para desenhar a solução perfeita para sua necessidade, integrando as melhores tecnologias do mercado.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-4 text-lg"><CheckCircle size={24} className="text-blue-500" /> Atendimento Consultivo</li>
                <li className="flex items-center gap-4 text-lg"><CheckCircle size={24} className="text-blue-500" /> Projetos Personalizados</li>
                <li className="flex items-center gap-4 text-lg"><CheckCircle size={24} className="text-blue-500" /> Suporte Técnico Especializado</li>
              </ul>
            </div>

            <LeadForm />
          </div>
        </div>
      </section>

      {/* Instagram Feed Section */}
      <section className="bg-white py-16 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center mb-10 text-center">
            <div className="w-16 h-16 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 p-[2px] rounded-full mb-4">
              <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center p-2">
                <img src={siteSettings.logoUrl} className="w-full h-auto object-contain brightness-110" alt={siteSettings.instagramHandle} />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Acompanhe nosso dia a dia</h3>
            <a href={`https://instagram.com/${instaUser}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 font-medium flex items-center gap-1 mt-1 hover:text-blue-800">
              <Instagram size={16} /> @{instaUser} <ExternalLink size={14} />
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {instagramPosts.map((post) => (
              <a key={post.id} href={post.instagramLink} target="_blank" rel="noopener noreferrer" className="group relative aspect-square overflow-hidden rounded-xl bg-slate-100">
                <img src={post.imageUrl} alt="Instagram Post" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Instagram className="text-white" size={32} />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;