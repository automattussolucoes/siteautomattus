import React from 'react';
import {
    MessageSquare, Bot, Zap, Clock, Shield, ArrowRight,
    CheckCircle2, Globe, Smartphone, Brain, Users,
    LayoutDashboard, Target, CheckSquare, BarChart2, Code, Megaphone,
    Headset, TrendingUp, Handshake
} from 'lucide-react';
import { Link } from 'react-router-dom';

const CRMChatbot: React.FC = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Hero Section */}
            <section className="relative pt-32 pb-24 overflow-hidden border-b border-slate-50">
                <div className="absolute top-0 left-0 w-full h-full bg-[#f8f9fa] -z-10 opacity-50"></div>
                <div className="absolute top-0 right-0 w-1/3 h-full bg-amber-600/5 -skew-x-12 translate-x-1/4 -z-10"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <div className="max-w-4xl mx-auto flex flex-col items-center">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-100 mb-8">
                            <Bot size={16} className="text-amber-600" />
                            <span className="text-[10px] font-black text-amber-600 uppercase tracking-widest">Inteligência Comercial</span>
                        </div>
                        <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.9] tracking-tighter mb-10">
                            CRM de Vendas <br />
                            <span className="text-amber-600">Inteligente</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-500 font-medium leading-relaxed max-w-2xl mb-12 mx-auto">
                            Gerencie leads, acompanhe negociações e maximize suas conversões com o ecossistema mais moderno de Automação Comercial.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center">
                            <a href="https://wa.me/5584999999999" target="_blank" rel="noopener noreferrer" className="bg-slate-900 text-white px-12 py-6 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-amber-600 transition-all shadow-2xl shadow-amber-100 flex items-center justify-center gap-3 active:scale-95">
                                Agendar Demonstração <ArrowRight size={18} />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* CRM Login Gateway Section */}
            <section className="py-12 bg-[#f8f9fa]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-2xl border border-slate-100 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl -mr-32 -mt-32"></div>

                        <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
                            <div>
                                <div className="p-3 bg-amber-50 rounded-2xl w-fit text-amber-600 mb-6">
                                    <Shield size={28} />
                                </div>
                                <h3 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tighter uppercase mb-4">
                                    Acesso ao <span className="text-amber-600">Sistema</span>
                                </h3>
                                <p className="text-slate-500 text-lg font-medium leading-relaxed mb-8">
                                    Utilize suas credenciais da Automattus para acessar seu painel de controle, gerenciar leads e configurar seus bots.
                                </p>

                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 text-slate-400">
                                        <CheckCircle2 size={18} className="text-green-500" />
                                        <span className="text-sm font-bold uppercase tracking-widest">Ambiente Seguro SSL</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-400">
                                        <CheckCircle2 size={18} className="text-green-500" />
                                        <span className="text-sm font-bold uppercase tracking-widest">Acesso Multi-nível</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-slate-50 p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-inner">
                                <form
                                    action="https://crm.automattus.com.br/pt/users/sign_in"
                                    method="GET"
                                    className="space-y-6"
                                >
                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">E-mail de Acesso</label>
                                        <input
                                            type="email"
                                            placeholder="seu@email.com"
                                            className="w-full p-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-amber-500/20 outline-none font-bold text-slate-900 transition-all shadow-sm"
                                            required
                                        />
                                    </div>

                                    <div className="pt-4">
                                        <button
                                            className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-amber-600 transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-3 group active:scale-95"
                                        >
                                            Entrar no CRM <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                        </button>

                                        <div className="mt-8 pt-8 border-t border-slate-200 flex flex-col items-center gap-4">
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Problemas com o acesso?</p>
                                            <a
                                                href="https://crm.automattus.com.br/pt/users/password/new"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-amber-600 font-black text-[10px] uppercase tracking-widest hover:underline"
                                            >
                                                Recuperar minha senha
                                            </a>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 1: Sales CRM */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <span className="text-amber-600 font-black text-[10px] uppercase tracking-[0.4em] block mb-4">Pilar 01</span>
                            <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter mb-6">Gestão de Leads e Contatos</h2>
                            <p className="text-slate-500 text-lg font-medium mb-10 leading-relaxed">Domine seu processo comercial do início ao fim com ferramentas feitas para converter.</p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {[
                                    "Funil de Vendas Kanban Personalizável",
                                    "Integração WhatsApp",
                                    "Preenchimento automático via IA",
                                    "Tarefas e Responsáveis",
                                    "Relatórios em tempo real",
                                    "Webhooks e API robustos"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3 text-sm font-bold text-slate-700">
                                        <CheckCircle2 size={18} className="text-amber-500 flex-shrink-0" />
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-slate-50 rounded-[3rem] p-8 border border-slate-100 shadow-inner">
                            <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-100">
                                <div className="flex items-center justify-between mb-8">
                                    <h4 className="font-black text-slate-900">Pipeline de Vendas</h4>
                                    <LayoutDashboard className="text-amber-500" size={20} />
                                </div>
                                <div className="grid grid-cols-3 gap-4">
                                    {['Leads', 'Contato', 'Proposta'].map(col => (
                                        <div key={col} className="space-y-3">
                                            <p className="text-[10px] font-black uppercase text-slate-400">{col}</p>
                                            <div className="h-20 bg-slate-50 rounded-xl border border-dashed border-slate-200"></div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 2: AI Agent */}
            <section className="py-24 bg-slate-950 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/10 rounded-full blur-[120px] -mr-48 -mt-48"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div className="order-2 lg:order-1 relative">
                            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[3rem] p-10">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center text-slate-900"><Bot size={24} /></div>
                                    <div>
                                        <p className="font-black text-sm uppercase">Agente IA Ativo</p>
                                        <p className="text-amber-400 text-[10px] font-black uppercase tracking-widest">WhatsApp Business</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="bg-white/5 p-4 rounded-2xl text-xs text-slate-300 italic">"Analisando áudio do cliente e preenchendo o CRM..."</div>
                                    <div className="bg-amber-500/10 p-4 rounded-2xl text-xs text-amber-200 font-medium">Lead qualificado: Interesse em Automação Premium capturado.</div>
                                </div>
                            </div>
                        </div>
                        <div className="order-1 lg:order-2">
                            <span className="text-amber-500 font-black text-[10px] uppercase tracking-[0.4em] block mb-4">Pilar 02</span>
                            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-6">Agente de Atendimento IA</h2>
                            <p className="text-slate-400 text-lg font-medium mb-10 leading-relaxed">Comunicação multicanal eficiente para respostas rápidas e personalizadas 24/7.</p>

                            <ul className="grid grid-cols-1 gap-4">
                                {[
                                    "Conectado direto ao WhatsApp",
                                    "Base de conhecimento personalizada",
                                    "Escalonamento humano inteligente",
                                    "Transcrição e entendimento de áudios",
                                    "Responsáveis e fila de atendimento"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-4 text-slate-300 font-bold">
                                        <Zap size={16} className="text-amber-500" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 3: Central de Atendimento */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-amber-600 font-black text-[10px] uppercase tracking-[0.4em] block mb-4">Pilar 03</span>
                        <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter mb-6">Central de Atendimento Completa</h2>
                        <p className="text-slate-500 text-lg font-medium max-w-2xl mx-auto">Organize o suporte ao cliente com gestão de tickets e tecnologia omnichannel.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: "Gerencie Tickets", desc: "Controle total de chamados e solicitações em uma interface intuitiva.", icon: <CheckSquare /> },
                            { title: "Escalonamento Humano", desc: "Transição suave da IA para o seu time quando a intervenção é necessária.", icon: <Handshake /> },
                            { title: "Histórico de Interação", desc: "Lembre-se de cada detalhe. Todo o histórico do cliente em um só clique.", icon: <Clock /> }
                        ].map((card, i) => (
                            <div key={i} className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100 hover:shadow-2xl transition-all duration-500 group">
                                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-amber-600 mb-6 shadow-sm group-hover:bg-amber-600 group-hover:text-white transition-all">
                                    {card.icon}
                                </div>
                                <h3 className="text-xl font-black text-slate-900 mb-4">{card.title}</h3>
                                <p className="text-slate-500 text-sm font-medium leading-relaxed">{card.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer CTA */}
            <section className="pb-32 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-amber-600 rounded-[4rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
                        <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter leading-none">O CRM que seu time <br />vai amar usar.</h2>
                        <p className="text-xl font-medium mb-12 opacity-90">Receba um orçamento personalizado para a operação da sua empresa.</p>
                        <a href="https://wa.me/5584999999999" target="_blank" rel="noopener noreferrer" className="bg-slate-900 text-white px-12 py-6 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white hover:text-amber-600 transition-all shadow-2xl inline-flex items-center gap-4">
                            Falar com um Consultor <MessageSquare size={18} />
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CRMChatbot;
