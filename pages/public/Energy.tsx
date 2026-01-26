import React, { useState } from 'react';
import {
    Sun, Zap, TrendingDown, CheckCircle2,
    ArrowRight, BarChart3, HelpCircle,
    ShieldCheck, Battery, Layout, Calculator,
    CheckCircle, MessageSquare
} from 'lucide-react';
import { useStore } from '../../context/Store';
import { SolutionType } from '../../types';

const Energy: React.FC = () => {
    const { solutions } = useStore();
    const energySolutions = solutions.filter(s => s.type === SolutionType.ENERGY);

    const [monthlyBill, setMonthlyBill] = useState(500);
    const estimatedSavings = monthlyBill * 0.95; // 95% economy

    return (
        <div className="bg-white min-h-screen text-slate-900">
            {/* Hero Section - Estilo "Boutique de Tecnologia" */}
            <section className="relative pt-32 pb-24 overflow-hidden border-b border-slate-50">
                <div className="absolute top-0 left-0 w-full h-full bg-[#f8f9fa] -z-10 opacity-50"></div>
                <div className="absolute top-0 right-0 w-1/3 h-full bg-yellow-600/5 -skew-x-12 translate-x-1/4 -z-10"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <div className="max-w-4xl mx-auto flex flex-col items-center">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-50 border border-yellow-100 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                            <Sun size={14} className="text-yellow-600 animate-spin-slow" />
                            <span className="text-[10px] font-black text-yellow-600 uppercase tracking-widest">Energia Limpa & Sustentável</span>
                        </div>
                        <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.9] tracking-tighter mb-10">
                            Reduza sua <br />
                            <span className="text-blue-600">conta em 95%</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-500 font-medium leading-relaxed max-w-2xl mb-12 mx-auto">
                            Transforme seu telhado em uma fonte de economia e lucro. Instalação profissional com os melhores equipamentos do mercado em Natal-RN.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center">
                            <a href="https://wa.me/5584999999999" target="_blank" rel="noopener noreferrer" className="bg-slate-900 text-white px-12 py-6 rounded-2xl font-black text-xs tracking-widest hover:bg-blue-600 transition-all shadow-2xl shadow-slate-200 flex items-center justify-center gap-3 active:scale-95">
                                Simular Economia <Calculator size={18} />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Study Section */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto">
                        <div className="bg-white rounded-[4rem] p-10 md:p-16 shadow-2xl border border-slate-100 relative z-20 overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-400"></div>
                            <h3 className="text-2xl font-black mb-8 tracking-tighter text-center">Estudo de Viabilidade</h3>
                            <div className="space-y-8">
                                <div>
                                    <div className="flex justify-between mb-4">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sua fatura mensal</span>
                                        <span className="text-lg font-black text-slate-900">R$ {monthlyBill}</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="300"
                                        max="10000"
                                        step="100"
                                        value={monthlyBill}
                                        onChange={(e) => setMonthlyBill(Number(e.target.value))}
                                        className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                    />
                                </div>
                                <div className="p-8 bg-blue-600 rounded-3xl text-white shadow-xl shadow-blue-500/20">
                                    <p className="text-[10px] font-black uppercase tracking-widest opacity-80 mb-2">Economia Estimada</p>
                                    <div className="flex items-end gap-2 text-center justify-center lg:justify-start">
                                        <span className="text-4xl md:text-5xl font-black leading-none">R$ {estimatedSavings.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                                        <span className="text-xs font-bold opacity-80 pb-1">/mês</span>
                                    </div>
                                    <div className="mt-6 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest justify-center lg:justify-start">
                                        <CheckCircle size={14} className="text-yellow-400" /> Payback estimado em 3 anos
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Decorative element */}
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-yellow-400/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
                    </div>
                </div>
            </section>

            {/* Dynamic Solar Solutions */}
            <section id="how-it-works" className="py-32 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <span className="text-blue-600 font-black text-[10px] tracking-[0.4em] block mb-4">Soluções</span>
                        <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter">Tecnologia Fotovoltaica</h2>
                        <p className="text-slate-500 font-medium mt-6 max-w-2xl mx-auto text-lg">Projetos sob medida para residências, comércios, indústrias e agronegócio.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {energySolutions.length > 0 ? (
                            energySolutions.map((item) => (
                                <div key={item.id} className="group bg-white rounded-[3rem] border border-slate-100 hover:border-blue-500/20 hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-500 p-8 flex flex-col">
                                    <div className="aspect-[4/3] rounded-[2rem] overflow-hidden mb-8 relative">
                                        <img src={item.imageUrl} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" alt={item.name} />
                                    </div>
                                    <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-4">{item.name}</h3>
                                    <p className="text-slate-500 text-sm font-medium leading-relaxed mb-10 flex-1">
                                        {item.description}
                                    </p>
                                    <div className="mt-auto space-y-4">
                                        {item.features.slice(0, 3).map((feat, i) => (
                                            <div key={i} className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                                <CheckCircle2 size={16} className="text-blue-600" /> {feat}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))
                        ) : (
                            // Fallback items
                            [
                                {
                                    title: 'Sistemas Residenciais',
                                    desc: 'Conforto para sua família sem se preocupar com o ar-condicionado.',
                                    icon: <Sun className="text-blue-600" />
                                },
                                {
                                    title: 'Sistemas Comerciais',
                                    desc: 'Reduza custos operacionais e aumente a lucratividade do seu negócio.',
                                    icon: <TrendingDown className="text-blue-600" />
                                },
                                {
                                    title: 'Usinas de Investimento',
                                    desc: 'Rentabilidade garantida com geração distribuída em larga escala.',
                                    icon: <Battery className="text-blue-600" />
                                }
                            ].map((item, i) => (
                                <div key={i} className="bg-white rounded-[3rem] p-10 border border-slate-100 flex flex-col items-center text-center hover:shadow-xl transition-all">
                                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 shadow-inner">
                                        {item.icon}
                                    </div>
                                    <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">{item.title}</h3>
                                    <p className="text-slate-500 text-sm font-medium leading-relaxed mb-0">
                                        {item.desc}
                                    </p>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </section>

            {/* Premium Features */}
            <section className="py-32 bg-slate-900 text-white overflow-hidden relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-600/5 blur-[150px] -z-0"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-24 items-center">
                        <div>
                            <span className="text-blue-500 font-black text-[10px] tracking-[0.4em] block mb-6">Qualidade PRO</span>
                            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-10 leading-none">O padrão <br /><span className="text-blue-500">Automattus.</span></h2>
                            <p className="text-xl text-slate-400 font-medium mb-12">Não apenas instalamos painéis. Entregamos uma infraestrutura de Energia inteligente com os maiores players globais.</p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                                <div className="space-y-4">
                                    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-blue-500 mb-6">
                                        <ShieldCheck size={28} />
                                    </div>
                                    <h4 className="text-lg font-black uppercase">Garantia 25 Anos</h4>
                                    <p className="text-sm text-slate-500 font-medium">Equipamentos de Tier 1 com garantia estendida de performance.</p>
                                </div>
                                <div className="space-y-4">
                                    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-blue-500 mb-6">
                                        <BarChart3 size={28} />
                                    </div>
                                    <h4 className="text-lg font-black uppercase">Monitoramento APP</h4>
                                    <p className="text-sm text-slate-500 font-medium">Acompanhe sua geração em tempo real direto pelo celular.</p>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-4 mt-12">
                                <img src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=400&q=80" className="w-full aspect-[3/4] object-cover rounded-[3rem]" alt="Solar" />
                                <div className="bg-blue-600 p-8 rounded-[3rem] text-center shadow-2xl shadow-blue-500/20">
                                    <Sun size={40} className="mx-auto text-white mb-4" />
                                    <p className="text-2xl font-black">+100</p>
                                    <p className="text-[10px] font-black opacity-80 tracking-widest">Obras entregues</p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="bg-white/5 backdrop-blur-xl p-8 rounded-[3rem] border border-white/10 text-center">
                                    <Zap size={40} className="mx-auto text-blue-500 mb-4" />
                                    <p className="text-2xl font-black">350kWp</p>
                                    <p className="text-[10px] font-black opacity-80 tracking-widest">Instalados</p>
                                </div>
                                <img src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=400&q=80" className="w-full aspect-[3/4] object-cover rounded-[3rem]" alt="Solar 2" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section className="py-32 bg-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <span className="text-yellow-600 font-black text-[10px] tracking-[0.4em] block mb-8">Pronto para Mudar?</span>
                    <h2 className="text-4xl md:text-7xl font-black text-slate-900 mb-10 tracking-tighter leading-[0.9]">Pare de pagar <br /><span className="text-yellow-600">pela luz do sol.</span></h2>
                    <p className="text-xl md:text-2xl text-slate-500 mb-12 font-medium">Fale com um de nossos especialistas em Energia Solar e receba um orçamento personalizado em 24h.</p>
                    <a href="https://wa.me/5584999999999" target="_blank" rel="noopener noreferrer" className="bg-slate-900 text-white px-12 py-6 rounded-2xl font-black text-xs tracking-widest hover:bg-yellow-600 transition-all shadow-2xl shadow-slate-200 inline-flex items-center gap-4 active:scale-95">
                        Falar com um Consultor <MessageSquare size={18} />
                    </a>
                </div>
            </section>
        </div>
    );
};

export default Energy;
