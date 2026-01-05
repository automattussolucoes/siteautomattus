import React, { useState } from 'react';
import { 
  Users, 
  BarChart3, 
  Zap, 
  Globe, 
  ShieldCheck, 
  LayoutDashboard, 
  MessageSquare, 
  Target,
  ArrowRight,
  ChevronRight,
  LogIn,
  ExternalLink,
  Lock
} from 'lucide-react';

const CRM: React.FC = () => {
  const [iframeError, setIframeError] = useState(false);

  const features = [
    {
      title: "Pipeline de Vendas Visual",
      description: "Gerencie suas oportunidades de forma visual. Arraste e solte leads entre etapas e tenha total clareza do seu funil de vendas em tempo real.",
      icon: <LayoutDashboard size={24} />,
    },
    {
      title: "Automações Inteligentes",
      description: "Crie fluxos de trabalho que trabalham por você. Dispare e-mails, crie tarefas e atualize status automaticamente baseados no comportamento do cliente.",
      icon: <Zap size={24} />,
    },
    {
      title: "Gestão de Clientes (360º)",
      description: "Histórico completo de interações, documentos, notas e tarefas em um só lugar. Saiba exatamente o que foi falado em cada ponto de contato.",
      icon: <Users size={24} />,
    },
    {
      title: "Relatórios e BI Integrado",
      description: "Tome decisões baseadas em dados. Acompanhe taxas de conversão, metas da equipe e previsões de faturamento com dashboards interativos.",
      icon: <BarChart3 size={24} />,
    },
    {
      title: "Comunicação Centralizada",
      description: "Integre WhatsApp, E-mail e Telefone diretamente no CRM. Mantenha toda a comunicação da sua equipe organizada e auditável.",
      icon: <MessageSquare size={24} />,
    },
    {
      title: "Campos Customizáveis",
      description: "O Automattus CRM se adapta ao seu negócio, não o contrário. Crie campos personalizados para capturar as informações que realmente importam.",
      icon: <Target size={24} />,
    }
  ];

  const portalUrl = "https://crm.automattus.com.br/pt/users/sign_in";

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500 via-transparent to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold bg-blue-600/20 text-blue-400 border border-blue-600/30 mb-8 uppercase tracking-widest">
                Automattus Sales CRM
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-8 leading-tight">
                Controle total das suas <br />
                <span className="text-blue-500">vendas e processos.</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-400 mb-10 leading-relaxed max-w-xl">
                Acesse o painel administrativo do seu CRM e gerencie leads, propostas e métricas de performance em um único lugar.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={portalUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-center hover:bg-blue-500 transition-all shadow-xl shadow-blue-900/50 flex items-center justify-center gap-2"
                >
                  <ExternalLink size={20} /> Abrir em Nova Aba
                </a>
                <a href="#features" className="bg-white/5 backdrop-blur-md text-white px-8 py-4 rounded-xl font-bold text-center hover:bg-white/10 transition-all border border-white/10 flex items-center justify-center gap-2">
                  Conhecer Recursos <ChevronRight size={18} />
                </a>
              </div>
            </div>
            
            <div className="order-1 lg:order-2 relative w-full h-[550px]">
              {/* Login Form Container / Replacement for Main Image */}
              <div className="h-full w-full bg-slate-800 rounded-3xl overflow-hidden border border-slate-700 shadow-2xl relative">
                <div className="absolute top-0 left-0 w-full h-12 bg-slate-900/50 border-b border-slate-700 flex items-center px-4 justify-between z-20">
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                    </div>
                    <div className="text-[10px] text-slate-500 font-mono tracking-tighter truncate max-w-[200px]">
                        crm.automattus.com.br/users/sign_in
                    </div>
                    <div className="w-10"></div>
                </div>
                
                {/* Fallback button if Iframe is blocked by same-origin policy */}
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-8 text-center pointer-events-none bg-slate-900/20">
                     {/* This content only shows visually as a backup or background */}
                     {!iframeError && (
                        <div className="animate-pulse space-y-4 w-64 opacity-20">
                            <div className="h-8 bg-slate-700 rounded w-1/2 mx-auto"></div>
                            <div className="h-10 bg-slate-700 rounded w-full"></div>
                            <div className="h-10 bg-slate-700 rounded w-full"></div>
                            <div className="h-12 bg-blue-600/50 rounded w-full"></div>
                        </div>
                     )}
                </div>

                <iframe 
                  src={portalUrl} 
                  className="w-full h-full border-none pt-12 relative z-0"
                  title="Automattus CRM Login"
                  onLoad={(e) => {
                    // Custom logic could be added here if needed
                  }}
                />

                {/* Secure Badge Overlay */}
                <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur px-3 py-1.5 rounded-lg border border-slate-700 flex items-center gap-2 text-[10px] font-bold text-slate-400">
                    <Lock size={12} className="text-green-500" /> CONEXÃO SEGURA SSL
                </div>
              </div>

              {/* Decorative Floating Element */}
              <div className="absolute -bottom-6 -right-6 bg-blue-600 p-4 rounded-2xl shadow-2xl text-white hidden md:block animate-bounce-slow">
                 <div className="flex items-center gap-3">
                    <Zap size={24} />
                    <div>
                        <p className="text-[10px] font-bold uppercase opacity-80">Acesso</p>
                        <p className="text-lg font-black">Instântaneo</p>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Login Portal Section (Simplified duplicate removal since it's now in the Hero) */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h2 className="text-2xl font-bold text-slate-900">Portal de Gestão</h2>
                <p className="text-slate-500 mt-2">Utilize suas credenciais corporativas para entrar no sistema.</p>
            </div>
            
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200 p-8 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
                        <ShieldCheck size={32} />
                    </div>
                    <div>
                        <h4 className="text-xl font-bold text-slate-900">Segurança de Dados</h4>
                        <p className="text-slate-500 text-sm">Criptografia AES-256 e backups automáticos diários.</p>
                    </div>
                </div>
                
                <div className="h-12 w-px bg-slate-200 hidden md:block"></div>

                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
                        <Globe size={32} />
                    </div>
                    <div>
                        <h4 className="text-xl font-bold text-slate-900">Cloud Nativo</h4>
                        <p className="text-slate-500 text-sm">Acesse de qualquer dispositivo, a qualquer hora.</p>
                    </div>
                </div>

                <a 
                    href={portalUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full md:w-auto bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg flex items-center justify-center gap-3"
                >
                    Fazer Login Agora <ArrowRight size={20} />
                </a>
            </div>
        </div>
      </section>

      {/* Features Grid (Bolten Style) */}
      <section id="features" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-base text-blue-600 font-bold tracking-widest uppercase mb-4">Recursos de Elite</h2>
            <p className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
               Tudo o que você precisa em <br className="hidden md:block" />
               uma única plataforma.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="p-8 rounded-3xl bg-white border border-slate-100 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-900/5 transition-all group">
                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-600 group-hover:bg-blue-600 group-hover:text-white transition-all mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
                <h2 className="text-3xl md:text-5xl font-extrabold mb-8 leading-tight">
                    Por que escolher o <br />
                    CRM da Automattus?
                </h2>
                <div className="space-y-6">
                    <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-blue-600 flex-shrink-0 flex items-center justify-center font-bold">1</div>
                        <div>
                            <h4 className="font-bold text-lg mb-1">Implementação sem Atrito</h4>
                            <p className="text-slate-400 text-sm">Nada de meses de treinamento. Nossa interface intuitiva garante que sua equipe comece a usar em minutos.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-blue-600 flex-shrink-0 flex items-center justify-center font-bold">2</div>
                        <div>
                            <h4 className="font-bold text-lg mb-1">Foco em Conversão</h4>
                            <p className="text-slate-400 text-sm">Desenvolvido com foco no fechamento. O sistema te avisa quando agir para não perder nenhuma oportunidade.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-blue-600 flex-shrink-0 flex items-center justify-center font-bold">3</div>
                        <div>
                            <h4 className="font-bold text-lg mb-1">Ecossistema Automattus</h4>
                            <p className="text-slate-400 text-sm">Integração nativa com nossas outras soluções de automação comercial e logística.</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="lg:w-1/2 relative">
                <div className="bg-blue-600/10 border border-blue-600/20 p-8 rounded-3xl">
                    <div className="space-y-4">
                        <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                            <div className="h-2 w-24 bg-blue-500 rounded-full mb-2"></div>
                            <div className="h-4 w-full bg-white/10 rounded-md"></div>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl border border-white/10 translate-x-4">
                            <div className="h-2 w-16 bg-green-500 rounded-full mb-2"></div>
                            <div className="h-4 w-full bg-white/10 rounded-md"></div>
                        </div>
                        <div className="bg-blue-600 p-4 rounded-xl shadow-lg shadow-blue-600/30 -translate-x-2">
                            <div className="flex items-center justify-between mb-2">
                                <div className="h-2 w-20 bg-white/40 rounded-full"></div>
                                <div className="h-5 w-5 bg-white/20 rounded-full"></div>
                            </div>
                            <div className="h-4 w-full bg-white/30 rounded-md"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-24 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-8 tracking-tight">Impulsione suas vendas hoje.</h2>
          <p className="text-xl text-blue-100 mb-12">
            Mais do que um CRM, o Automattus é o cérebro comercial da sua empresa.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
                href={portalUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white text-blue-600 px-10 py-5 rounded-2xl font-extrabold text-lg hover:bg-slate-50 transition-all shadow-2xl flex items-center justify-center gap-3"
            >
              Criar minha conta <ArrowRight size={20} />
            </a>
            <button className="bg-blue-700 text-white px-10 py-5 rounded-2xl font-extrabold text-lg hover:bg-blue-800 transition-all border border-blue-500/30">
              Falar com um Especialista
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CRM;