import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/Store';
import { SolutionType } from '../../types';
import {
  ArrowRight, ShoppingBag, ShieldCheck, Zap, MessageSquare,
  Tablet, Users, Globe, Play, CheckCircle, Instagram, ExternalLink,
  ChevronRight, ArrowUpRight, Sun
} from 'lucide-react';
import LeadForm from '../../components/LeadForm';

const Home: React.FC = () => {
  const { solutions, siteSettings, instagramPosts } = useStore();
  const instaUser = siteSettings.instagramHandle.replace('@', '');

  // Categorias para exibir na Home
  const displayCategories = [
    {
      id: 'automation',
      title: 'Automação',
      sub: 'Empresas e Casas',
      type: SolutionType.AUTOMATION,
      icon: <Zap size={24} />,
      link: '/automacao',
      description: 'Transforme sua residência ou empresa com tecnologia invisível.',
      color: 'blue'
    },
    {
      id: 'crm',
      title: 'CRM AI',
      sub: 'Chatbot',
      type: SolutionType.AI,
      icon: <MessageSquare size={24} />,
      link: '/crm-chatbot',
      description: 'Venda e atenda no piloto automático com inteligência artificial.',
      color: 'indigo'
    },
    {
      id: 'pdv',
      title: 'PDV',
      sub: 'Varejo e Food',
      type: SolutionType.SYSTEM,
      icon: <Tablet size={24} />,
      link: '/pdv',
      description: 'Sistemas de frente de caixa completos para o seu negócio.',
      color: 'slate'
    },
    {
      id: 'energy',
      title: 'Energia',
      sub: 'Solar',
      type: SolutionType.ENERGY,
      icon: <Sun size={24} />,
      link: '/energia',
      description: 'Gere sua própria Energia e reduza sua conta em até 95%.',
      color: 'yellow'
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section - Estilo "Boutique de Tecnologia" */}
      <section className="relative pt-32 pb-24 overflow-hidden border-b border-slate-50">
        <div className="absolute top-0 left-0 w-full h-full bg-[#f8f9fa] -z-10 opacity-50"></div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/5 -skew-x-12 translate-x-1/4 -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
              <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Tecnologia que Simplifica</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.9] tracking-tighter mb-10">
              Automatizamos <br />
              <span className="text-blue-600">sua Empresa</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-500 font-medium leading-relaxed max-w-2xl mb-12 mx-auto">
              Conectamos soluções de Automação, Sistemas, IA e Energia para levar seu negócio ao próximo nível.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a href="#contact" className="bg-slate-900 text-white px-12 py-6 rounded-2xl font-black text-xs tracking-widest hover:bg-blue-600 transition-all shadow-2xl shadow-slate-200 flex items-center justify-center gap-3 active:scale-95">
                PROJETO DE AUTOMAÇÃO <Zap size={18} />
              </a>
              <Link to="/loja" className="bg-white text-slate-900 border border-slate-200 px-12 py-6 rounded-2xl font-black text-xs tracking-widest hover:bg-slate-50 transition-all flex items-center justify-center gap-3">
                VISITAR LOJA <ShoppingBag size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {displayCategories.map((cat) => (
              <Link
                key={cat.id}
                to={cat.link}
                className="group bg-white p-10 rounded-[3rem] border border-slate-100 hover:border-blue-500/20 hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-500 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-900 group-hover:bg-blue-600 group-hover:text-white transition-all mb-8 shadow-inner mx-auto">
                  {cat.icon}
                </div>
                <span className="text-[10px] font-black text-blue-600 tracking-[0.2em] mb-2">{cat.sub}</span>
                <h3 className="text-3xl font-black text-slate-900 tracking-tighter mb-4">{cat.title}</h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed mb-10 flex-1">
                  {cat.description}
                </p>
                <div className="flex items-center gap-2 text-slate-900 font-black text-[10px] uppercase tracking-widest group-hover:text-blue-600 transition-colors justify-center">
                  Explorar <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Systems Highlights */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* CRM Challenge Space */}
            <div className="relative group bg-slate-900 rounded-[3.5rem] p-12 overflow-hidden border border-white/5 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-blue-600/20 rounded-2xl flex items-center justify-center text-blue-400 mb-8 border border-blue-600/20">
                  <MessageSquare size={28} />
                </div>
                <span className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em] block mb-4">Inteligência Artificial</span>
                <h2 className="text-4xl font-black text-white leading-tight tracking-tighter mb-6">CRM IA <br /><span className="text-blue-400">Chatbot</span></h2>
                <p className="text-slate-400 text-lg font-medium leading-relaxed mb-10 max-w-md">
                  Venda e atenda no piloto automático 24/7 com inteligência artificial humanizada.
                </p>
                <Link to="/crm-chatbot" className="inline-flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-xs tracking-widest hover:bg-blue-500 transition-all shadow-xl shadow-blue-900/20">
                  Conhecer CRM <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {/* PDV Challenge Space */}
            <div className="relative group bg-slate-900 rounded-[3.5rem] p-12 overflow-hidden border border-white/5 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-blue-600/20 rounded-2xl flex items-center justify-center text-blue-400 mb-8 border border-blue-600/20">
                  <Tablet size={28} />
                </div>
                <span className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em] block mb-4">Gestão Comercial</span>
                <h2 className="text-4xl font-black text-white leading-tight tracking-tighter mb-6">PDV <br /><span className="text-blue-500">Varejo e Food</span></h2>
                <p className="text-slate-400 text-lg font-medium leading-relaxed mb-10 max-w-md">
                  Sistemas de frente de caixa completos, estáveis e integrados para o seu negócio.
                </p>
                <Link to="/pdv" className="inline-flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-xs tracking-widest hover:bg-blue-500 transition-all">
                  Conhecer PDV <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dinamic Solution Sections */}
      <div className="space-y-0">
        {displayCategories.filter(cat => ['automation', 'energy'].includes(cat.id)).map((category) => {
          const items = solutions.filter(s => s.type === category.type).slice(0, 4);
          if (items.length === 0) return null;

          return (
            <section key={category.type} className="py-16 border-t border-slate-50 group/section">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center text-center mb-16 gap-8">
                  <div className="max-w-2xl">
                    <span className="text-[10px] font-black text-blue-600 tracking-[0.3em] block mb-4">{(category as any).sub}</span>
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter leading-none">
                      {category.title}
                    </h2>
                  </div>
                  <Link to={category.link} className="flex items-center gap-3 px-8 py-4 bg-slate-50 hover:bg-slate-900 hover:text-white rounded-2xl transition-all font-black text-[10px] tracking-widest border border-slate-100">
                    {category.title} <ChevronRight size={16} />
                  </Link>
                </div>

                <div className="flex flex-wrap justify-center gap-8">
                  {items.map((item) => (
                    <Link
                      key={item.id}
                      to={`${category.link}#${item.id}`}
                      className="group bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-500 flex flex-col w-full sm:w-[calc(50%-1rem)] lg:w-[calc(25%-1.5rem)] max-w-sm"
                    >
                      <div className="aspect-[4/3] overflow-hidden relative p-4">
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-full h-full object-cover rounded-[2rem] group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                      <div className="p-8 flex flex-col flex-1">
                        <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-2">{item.category}</span>
                        <h3 className="text-lg font-black text-slate-900 mb-3 tracking-tight group-hover:text-blue-600 transition-colors">
                          {item.name}
                        </h3>
                        <p className="text-slate-500 text-xs font-medium line-clamp-2 mb-6 leading-relaxed">
                          {item.description}
                        </p>
                        <div className="mt-auto flex items-center gap-2 text-blue-600 font-black text-[8px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                          Saber Mais <ArrowRight size={10} />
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

      {/* Partners Section */}
      <section className="bg-white py-20 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-[100px] -mr-48 -mt-48"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <span className="text-blue-500 font-black text-[10px] uppercase tracking-[0.4em] block mb-4">Nossa Rede</span>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter">Parceiros</h2>
            <p className="text-slate-500 font-medium mt-6 max-w-2xl mx-auto text-lg">Empresas que confiamos e trabalhamos juntos com orgulho.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            {solutions.filter(s => s.type === SolutionType.PARTNER).map((partner) => (
              <div
                key={partner.id}
                className="group bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden hover:shadow-2xl hover:border-blue-500/10 transition-all duration-500 flex flex-col w-full sm:w-[calc(50%-1rem)] lg:w-[calc(25%-1.5rem)] max-w-sm"
              >
                <div className="aspect-[4/3] overflow-hidden relative p-4">
                  <img
                    src={partner.imageUrl}
                    alt={partner.name}
                    className="w-full h-full object-cover rounded-[2rem] transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <span className="text-[8px] font-black text-blue-600 uppercase tracking-widest mb-2">
                    {partner.category}
                  </span>
                  <h3 className="text-xl font-black text-slate-900 mb-3 tracking-tight group-hover:text-blue-600 transition-colors">
                    {partner.name}
                  </h3>
                  <p className="text-slate-500 text-xs font-medium line-clamp-2 leading-relaxed italic">
                    {partner.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Capture Form */}
      <section id="contact" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-[4rem] p-12 md:p-24 relative overflow-hidden shadow-2xl">
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] -mb-24 -mr-24"></div>
            <div className="grid lg:grid-cols-2 gap-20 items-center relative z-10">
              <div className="text-white">
                <span className="text-blue-500 font-black text-[10px] uppercase tracking-[0.4em] block mb-6">Contato Direto</span>
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-10 leading-none">Vamos criar <br />algo <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">único.</span></h2>
                <ul className="space-y-6">
                  <li className="flex items-center gap-6"><div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-blue-500"><CheckCircle size={24} /></div> <span className="text-xl font-bold">Projetos customizados</span></li>
                  <li className="flex items-center gap-6"><div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-blue-500"><CheckCircle size={24} /></div> <span className="text-xl font-bold">Instalação especializada</span></li>
                  <li className="flex items-center gap-6"><div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-blue-500"><CheckCircle size={24} /></div> <span className="text-xl font-bold">Suporte técnico 24/7</span></li>
                </ul>
              </div>
              <LeadForm />
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Feed Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center mb-16 gap-8">
            <div className="flex flex-col items-center gap-6">
              <div className="w-20 h-20 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 p-[2px] rounded-3xl shadow-lg">
                <div className="w-full h-full bg-slate-900 rounded-[1.4rem] flex items-center justify-center p-3">
                  <img src={siteSettings.logoUrl} className="w-full h-auto object-contain brightness-110" alt="Insta" />
                </div>
              </div>
              <div>
                <h3 className="text-3xl font-black text-slate-900 tracking-tighter">Nosso dia a dia</h3>
                <p className="text-slate-500 font-medium">Acompanhe os bastidores no Instagram</p>
              </div>
            </div>
            <a href={`https://instagram.com/${instaUser}`} target="_blank" rel="noopener noreferrer" className="bg-slate-50 text-slate-900 px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all border border-slate-100 flex items-center gap-3">
              <Instagram size={18} /> @{instaUser}
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {instagramPosts.map((post) => (
              <a key={post.id} href={post.instagramLink} target="_blank" rel="noopener noreferrer" className="group relative aspect-square overflow-hidden rounded-[2.5rem] bg-slate-50 border border-slate-100">
                <img src={post.imageUrl} alt="Instagram Post" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-blue-600/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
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