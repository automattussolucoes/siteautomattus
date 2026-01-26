import React from 'react';
import { ShoppingBag, Tablet, BarChart3, Users, Zap, ArrowRight, CheckCircle2, QrCode, CreditCard, Layers, MapPin } from 'lucide-react';

const PDVPage: React.FC = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Hero Section - Estilo "Boutique de Tecnologia" */}
            <section className="relative pt-32 pb-24 overflow-hidden border-b border-slate-50">
                <div className="absolute top-0 left-0 w-full h-full bg-[#f8f9fa] -z-10 opacity-50"></div>
                <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/5 -skew-x-12 translate-x-1/4 -z-10"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <div className="max-w-4xl mx-auto flex flex-col items-center">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                            <Tablet size={16} className="text-blue-600" />
                            <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Sistemas de Frente de Caixa</span>
                        </div>
                        <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.9] tracking-tighter mb-10">
                            Automattus <br />
                            <span className="text-blue-600">PDV</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-500 font-medium leading-relaxed max-w-2xl mb-12 mx-auto">
                            PDV completo para Varejo e Food. Controle de estoque, emissão fiscal e delivery integrados em Natal-RN.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center">
                            <a href="https://wa.me/5584999999999" target="_blank" rel="noopener noreferrer" className="bg-slate-900 text-white px-12 py-6 rounded-2xl font-black text-xs tracking-widest hover:bg-blue-600 transition-all shadow-2xl shadow-slate-200 flex items-center justify-center gap-3 active:scale-95">
                                Contratar Solução <ArrowRight size={18} />
                            </a>
                            <button onClick={() => window.location.href = '/admin/login'} className="bg-white text-slate-900 border border-slate-200 px-12 py-6 rounded-2xl font-black text-xs tracking-widest hover:bg-slate-50 transition-all flex items-center justify-center gap-3">
                                Acessar Plataforma <Zap size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-32 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <span className="text-blue-600 font-black text-[10px] uppercase tracking-[0.4em] block mb-4">Diferenciais</span>
                        <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter mb-6 text-center">Gestão sem esforço</h2>
                        <p className="text-slate-500 font-medium text-lg max-w-2xl mx-auto">Tudo o que sua loja precisa em uma única tela, com suporte local imediato em Natal.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 hover:border-blue-500/20 hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-500 flex flex-col items-center text-center">
                            <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center mb-8 text-slate-900 hover:bg-blue-600 hover:text-white transition-all shadow-inner mx-auto">
                                <Zap size={28} />
                            </div>
                            <h3 className="text-xl font-black text-slate-900 tracking-tight mb-4">Multiplataforma</h3>
                            <p className="text-slate-500 text-sm font-medium leading-relaxed">Funciona em Windows, Android, iOS e maquininhas. Com ou sem internet.</p>
                        </div>

                        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 hover:border-blue-500/20 hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-500 flex flex-col items-center text-center">
                            <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center mb-8 text-slate-900 hover:bg-blue-600 hover:text-white transition-all shadow-inner mx-auto">
                                <QrCode size={28} />
                            </div>
                            <h3 className="text-xl font-black text-slate-900 tracking-tight mb-4">Fiscal completo</h3>
                            <p className="text-slate-500 text-sm font-medium leading-relaxed">Emissão de NFC-e e NF-e referenciada. Tudo em conformidade total.</p>
                        </div>

                        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 hover:border-blue-500/20 hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-500 flex flex-col items-center text-center">
                            <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center mb-8 text-slate-900 hover:bg-blue-600 hover:text-white transition-all shadow-inner mx-auto">
                                <Layers size={28} />
                            </div>
                            <h3 className="text-xl font-black text-slate-900 tracking-tight mb-4">Estoque</h3>
                            <p className="text-slate-500 text-sm font-medium leading-relaxed">Cadastro automático via código de barras. Controle simples e eficiente.</p>
                        </div>

                        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 hover:border-blue-500/20 hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-500 flex flex-col items-center text-center">
                            <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center mb-8 text-slate-900 hover:bg-blue-600 hover:text-white transition-all shadow-inner mx-auto">
                                <ShoppingBag size={28} />
                            </div>
                            <h3 className="text-xl font-black text-slate-900 tracking-tight mb-4">Delivery</h3>
                            <p className="text-slate-500 text-sm font-medium leading-relaxed">Integração com iFood e página própria de vendas online integrada.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Payments Section */}
            <section className="py-32 bg-slate-950 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <span className="text-blue-500 font-black text-[10px] uppercase tracking-[0.4em] block mb-6">Finanças Integradas</span>
                            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-10 leading-none">Pagamentos <br /><span className="text-blue-500">sem atrito.</span></h2>
                            <p className="text-xl text-slate-400 font-medium mb-12">Aceite Pix, Cartão de Crédito e Débito diretamente integrados ao sistema. Conciliação automática e zero erros.</p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                <div className="flex items-center gap-4 text-white font-bold">
                                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-blue-400">
                                        <QrCode size={28} />
                                    </div>
                                    <span>Pagamento Via Pix</span>
                                </div>
                                <div className="flex items-center gap-4 text-white font-bold">
                                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-blue-400">
                                        <CreditCard size={28} />
                                    </div>
                                    <span>Cartão Integrado (TEF)</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-center">
                            <div className="relative w-full max-w-md aspect-video bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-[3rem] p-1 shadow-2xl">
                                <div className="w-full h-full bg-slate-900 rounded-[2.8rem] p-8 md:p-12 flex flex-col justify-between">
                                    <div className="flex justify-between items-start">
                                        <div className="w-14 h-14 bg-blue-600/20 rounded-2xl flex items-center justify-center">
                                            <ShoppingBag className="text-blue-500" />
                                        </div>
                                        <span className="text-slate-500 text-[10px] font-black tracking-[0.2em]">Automattus Business</span>
                                    </div>
                                    <h4 className="text-2xl md:text-3xl font-black text-white tracking-widest leading-none">**** **** **** 8842</h4>
                                    <div className="flex justify-between items-end">
                                        <span className="text-slate-400 text-sm font-bold tracking-widest">Sucesso Comercial</span>
                                        <div className="flex -space-x-3">
                                            <div className="w-10 h-10 bg-blue-500/80 rounded-full blur-sm"></div>
                                            <div className="w-10 h-10 bg-indigo-500/80 rounded-full blur-sm"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-32 bg-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <span className="text-blue-600 font-black text-[10px] tracking-[0.4em] block mb-8">Pronto para o Próximo Nível?</span>
                    <h2 className="text-4xl md:text-7xl font-black text-slate-900 mb-10 tracking-tighter leading-[0.9]">O varejo que <br /><span className="text-blue-600">você merece.</span></h2>
                    <p className="text-xl md:text-2xl text-slate-500 font-medium mb-12">Fale hoje mesmo com um consultor e descubra como o Automattus PDV pode transformar seu dia a dia em Natal-RN.</p>
                    <a href="https://wa.me/5584999999999" target="_blank" rel="noopener noreferrer" className="bg-slate-900 text-white px-12 py-6 rounded-2xl font-black text-xs tracking-widest hover:bg-blue-600 transition-all shadow-2xl shadow-slate-200 inline-flex items-center gap-3">
                        Quero uma Demonstração <ArrowRight size={24} />
                    </a>
                </div>
            </section>
        </div>
    );
};

export default PDVPage;
