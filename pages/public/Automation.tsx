import React from 'react';
import { Link } from 'react-router-dom';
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
  // Added missing Instagram icon
  Instagram
} from 'lucide-react';

const Automation: React.FC = () => {
  const services = [
    {
      title: "Iluminação Inteligente",
      description: "Crie cenários personalizados para cada momento. Controle tudo pelo smartphone ou por comando de voz, garantindo conforto e economia de energia.",
      icon: <Lightbulb size={32} className="text-blue-500" />,
      features: ["Controle de Intensidade", "Cenas Personalizadas", "Agendamento de Horários", "Controle de Cores RGB"]
    },
    {
      title: "Home Cinema & Áudio",
      description: "Transforme sua sala em um verdadeiro cinema com sistemas de som high-end e projeção de alta definição, tudo integrado em um único controle.",
      icon: <Tv size={32} className="text-blue-500" />,
      features: ["Som Surround 7.1", "Automação de Telão", "Integração com Streaming", "Multiroom de Áudio"]
    },
    {
      title: "Segurança Avançada",
      description: "Proteja o que é mais importante com monitoramento em tempo real, fechaduras biométricas e alertas inteligentes diretamente no seu celular.",
      icon: <Lock size={32} className="text-blue-500" />,
      features: ["Câmeras 4K", "Fechaduras Digitais", "Sensores de Presença", "Monitoramento Remoto"]
    },
    {
      title: "Climatização & Conforto",
      description: "Mantenha a temperatura ideal em todos os ambientes. Programe seu ar-condicionado ou aquecimento para ligar antes mesmo de você chegar em casa.",
      icon: <Thermometer size={32} className="text-blue-500" />,
      features: ["Termostatos WiFi", "Integração de Cortinas", "Controle de Umidade", "Eficiência Energética"]
    },
    {
      title: "Redes de Alta Performance",
      description: "Uma casa inteligente precisa de uma conexão robusta. Implementamos redes Mesh que garantem cobertura total e alta velocidade em todos os cômodos.",
      icon: <Wifi size={32} className="text-blue-500" />,
      features: ["Sistemas Mesh", "VLANs Seguras", "Gestão de Tráfego", "Estabilidade de Conexão"]
    },
    {
      title: "Controle Centralizado",
      description: "Simplifique sua vida com uma interface única. Controle iluminação, som, clima e segurança em um painel touch ou através da Siri, Alexa ou Google Home.",
      icon: <Smartphone size={32} className="text-blue-500" />,
      features: ["Interface Amigável", "Comandos de Voz", "Acesso Remoto", "Updates Automáticos"]
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-40">
           <img 
            src="https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1920&q=80" 
            alt="Luxury Smart Home" 
            className="w-full h-full object-cover"
           />
           <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-bold bg-blue-600 text-white mb-6 tracking-wide uppercase">
              Automattus Home
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight">
              Sua casa inteligente,<br /> do seu jeito.
            </h1>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
              Transformamos residências em ambientes inteligentes, seguros e confortáveis através da mais alta tecnologia em automação.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
               <a href="#contact" className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-center hover:bg-blue-500 transition-all shadow-xl shadow-blue-900/50">
                 Solicitar Orçamento
               </a>
               <Link to="/solutions" className="bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-full font-bold text-center hover:bg-white/20 transition-all border border-white/20">
                 Ver Soluções Corporativas
               </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Text */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
           <h2 className="text-3xl font-bold text-slate-900 mb-6">Tecnologia que Simplifica</h2>
           <p className="text-lg text-slate-600 leading-relaxed">
             A Automattus Home é especialista em integrar sistemas complexos em soluções simples de usar. 
             Nossa missão é proporcionar uma experiencial de moradia superior, onde a tecnologia trabalha 
             silenciosamente para aumentar sua qualidade de vida.
           </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
                <div className="mb-6 p-4 rounded-2xl bg-slate-50 w-fit group-hover:bg-blue-50 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-3 text-sm text-slate-500 font-medium">
                      <CheckCircle2 size={16} className="text-blue-500" /> {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase / Lifestyle */}
      <section className="bg-slate-900 py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2">
                 <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-8 leading-tight">
                    Experiência Imersiva em cada Detalhe.
                 </h2>
                 <p className="text-slate-400 text-lg mb-10 leading-relaxed">
                    Não instalamos apenas equipamentos; entregamos experiências. Desde o som ambiente que te acompanha em cada cômodo até a segurança que te deixa dormir tranquilo, cada projeto é único e pensado exclusivamente para o seu estilo de vida.
                 </p>
                 <div className="space-y-6">
                    <div className="flex items-start gap-4">
                       <div className="p-2 bg-blue-600 rounded-lg text-white mt-1">
                          <ShieldCheck size={20} />
                       </div>
                       <div>
                          <h4 className="text-white font-bold text-lg">Garantia e Suporte</h4>
                          <p className="text-slate-500 text-sm">Acompanhamento contínuo e manutenção preventiva.</p>
                       </div>
                    </div>
                    <div className="flex items-start gap-4">
                       <div className="p-2 bg-blue-600 rounded-lg text-white mt-1">
                          <CheckCircle2 size={20} />
                       </div>
                       <div>
                          <h4 className="text-white font-bold text-lg">Instalação Profissional</h4>
                          <p className="text-slate-500 text-sm">Equipe técnica altamente qualificada e certificada.</p>
                       </div>
                    </div>
                 </div>
              </div>
              <div className="lg:w-1/2 relative">
                 <div className="rounded-[2.5rem] overflow-hidden shadow-2xl">
                    <img 
                      src="https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=800&q=80" 
                      alt="Living Room Tech" 
                      className="w-full h-auto"
                    />
                 </div>
                 <div className="absolute -bottom-6 -right-6 bg-blue-600 p-8 rounded-3xl text-white shadow-2xl hidden md:block">
                    <p className="text-4xl font-black mb-1">100%</p>
                    <p className="text-xs font-bold uppercase tracking-widest opacity-80">Integrado</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Instagram Connect */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <h2 className="text-3xl font-bold text-slate-900 mb-4">Siga nossa jornada no Instagram</h2>
           <p className="text-slate-600 mb-10">Veja nossos projetos mais recentes e dicas de automação.</p>
           <a 
            href="https://www.instagram.com/automatushome" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform"
           >
              <Instagram size={24} /> @automatushome
           </a>
        </div>
      </section>

      {/* CTA Final */}
      <section id="contact" className="py-24 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
           <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-8">Vamos transformar sua casa hoje?</h2>
           <p className="text-blue-100 text-xl mb-12">
             Nossos especialistas estão prontos para criar o projeto de automação dos seus sonhos.
           </p>
           <Link to="/" className="bg-white text-blue-600 px-10 py-5 rounded-full font-extrabold text-lg hover:bg-slate-50 transition-all shadow-2xl flex items-center justify-center gap-3 mx-auto w-fit">
              Falar com um Consultor <ArrowRight size={20} />
           </Link>
        </div>
      </section>
    </div>
  );
};

export default Automation;