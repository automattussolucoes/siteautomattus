import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/Store';
import { SolutionType } from '../../types';
import {
  Lightbulb,
  Smartphone,
  Tv,
  Music,
  Lock,
  Thermometer,
  Wifi,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Instagram,
  Play,
  Volume2,
  Maximize,
  Monitor,
  Zap,
  MapPin
} from 'lucide-react';

const Automation: React.FC = () => {
  const { solutions, instagramPosts } = useStore();
  const automationSolutions = solutions.filter(s => s.type === SolutionType.AUTOMATION);

  const getIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'iluminação': return <Lightbulb size={32} className="text-amber-500" />;
      case 'entretenimento': return <Music size={32} className="text-purple-500" />;
      case 'segurança': return <Lock size={32} className="text-emerald-500" />;
      case 'conforto': return <Wifi size={32} className="text-blue-500" />;
      default: return <Zap size={32} className="text-blue-500" />;
    }
  };

  return (
    <div className="bg-white min-h-screen text-slate-900 selection:bg-blue-600/30">
      {/* Hero Section - Estilo "Boutique de Tecnologia" */}
      <section className="relative pt-32 pb-24 overflow-hidden border-b border-slate-50">
        <div className="absolute top-0 left-0 w-full h-full bg-[#f8f9fa] -z-10 opacity-50"></div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/5 -skew-x-12 translate-x-1/4 -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <Zap size={14} className="text-blue-600" />
              <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Design & Tecnologia</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.9] tracking-tighter mb-10">
              Sua Empresa e sua Casa <br />
              <span className="text-blue-600">Automatizadas</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-500 font-medium leading-relaxed max-w-2xl mb-12 mx-auto">
              Integramos o melhor da tecnologia mundial em iluminação, som e segurança para criar projetos que entendem você. Atendimento exclusivo para RN e PB.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a href="#contact" className="bg-slate-900 text-white px-12 py-6 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-600 transition-all shadow-2xl shadow-slate-200 flex items-center justify-center gap-3 active:scale-95">
                Solicitar Projeto <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Grid de Soluções Estilo "Cards Premium" */}
      <section className="py-32 relative bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <span className="text-blue-500 font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">Especialidades</span>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter uppercase mb-6">A Arte da Simplicidade</h2>
            <p className="text-slate-500 font-medium text-lg max-w-2xl mx-auto border-b border-slate-100 pb-12">
              Cada projeto é uma peça única, desenhada para integrar tecnologia invisível e design excepcional no seu dia a dia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {automationSolutions.map((item, index) => (
              <div key={index} className="group relative bg-slate-50 rounded-[4rem] overflow-hidden border border-transparent hover:border-blue-500/20 hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-700 p-2">
                <div className="bg-white rounded-[3.8rem] overflow-hidden">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <img src={item.imageUrl} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1.5s] ease-out group-hover:scale-110" alt={item.name} />
                    <div className="absolute top-10 left-10 p-5 bg-white/90 backdrop-blur-2xl rounded-[2rem] text-slate-900 shadow-2xl border border-white/20">
                      {getIcon(item.category)}
                    </div>
                  </div>
                  <div className="p-12 md:p-16 relative">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="w-8 h-px bg-blue-600"></span>
                      <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">{item.category}</span>
                    </div>
                    <h3 className="text-4xl font-black text-slate-900 mb-8 tracking-tighter uppercase">{item.name}</h3>
                    <p className="text-slate-500 text-lg mb-12 leading-relaxed font-medium">
                      {item.description}
                    </p>
                    <div className="grid grid-cols-1 gap-4">
                      {item.features.map((feat, i) => (
                        <div key={i} className="flex items-center gap-4 text-xs font-black text-slate-900 uppercase tracking-tight">
                          <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shadow-inner">
                            <CheckCircle2 size={12} />
                          </div>
                          {feat}
                        </div>
                      ))}
                    </div>

                    <div className="mt-12 pt-10 border-t border-slate-50">
                      <button className="flex items-center gap-3 text-slate-900 font-black text-[10px] uppercase tracking-[0.2em] group/btn hover:text-blue-600 transition-colors">
                        Personalizar Solução <ArrowRight size={16} className="text-blue-500 group-hover/btn:translate-x-2 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção Instagram */}
      <section className="py-32 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-blue-500 font-black uppercase tracking-widest text-xs mb-4 block">Visual Experience</span>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tighter">PROJETOS EM <span className="text-blue-600">ALTA PERFORMANCE.</span></h2>
            <p className="text-slate-500 font-medium">Acompanhe os bastidores e os resultados reais dos nossos projetos de Automação no Instagram.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {instagramPosts.slice(0, 5).map((post, i) => (
              <a key={i} href={post.instagramLink} target="_blank" rel="noopener noreferrer" className="aspect-square relative group overflow-hidden rounded-[2.5rem] bg-white border border-slate-100 shadow-sm">
                <img src={post.imageUrl} className="w-full h-full object-cover transition-all duration-[1.5s] ease-out group-hover:scale-125" alt="Gram Post" />
                <div className="absolute inset-0 bg-blue-600/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                  <Instagram className="text-white" size={32} />
                </div>
              </a>
            ))}
          </div>

          <div className="mt-16 text-center">
            <a
              href="https://www.instagram.com/automatushome"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-slate-900 text-white px-10 py-5 rounded-2xl font-black hover:bg-blue-600 transition-all shadow-2xl active:scale-95"
            >
              <Instagram size={20} /> @automatushome
            </a>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section id="contact" className="py-40 relative bg-white">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/5 blur-[150px] rounded-full z-0"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <span className="text-blue-600 font-black text-[10px] uppercase tracking-[0.4em] block mb-8">Inicie sua Transformação</span>
          <h2 className="text-5xl md:text-8xl font-black text-slate-900 mb-8 tracking-tighter leading-none uppercase">CONECTE SEU <br /><span className="text-blue-600">MUNDO.</span></h2>
          <p className="text-xl text-slate-500 mb-12 font-medium">Agende uma consultoria técnica e descubra como integrar tecnologia e design no seu projeto residencial ou corporativo em Natal.</p>
          <div className="inline-flex p-1 bg-slate-100 rounded-full border border-slate-200">
            <a href="#contact" className="bg-blue-600 text-white px-12 py-6 rounded-full font-black text-xl hover:bg-slate-900 transition-all shadow-xl shadow-blue-500/20">
              Falar com um Especialista
            </a>
          </div>
        </div>
      </section>

      {/* CSS Injections */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes fade-in { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 1s ease-out forwards; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </div>
  );
};

export default Automation;