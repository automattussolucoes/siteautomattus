import React from 'react';
import { ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';

const InfiniteShop: React.FC = () => {
    return (
        <div className="bg-white min-h-screen pt-20">
            {/* Header decorativo para integrar com o site original */}
            <div className="bg-slate-900 py-10 px-4 text-center border-b border-slate-800">
                <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter">
                    Automattus <span className="text-blue-500">Shop 2</span>
                </h1>
                <p className="text-slate-400 mt-2 font-medium">Parceria oficial InfinitePay</p>
            </div>

            {/* Conteúdo da Ponte (Bridge) */}
            <div className="max-w-4xl mx-auto px-4 py-20 text-center">
                <div className="bg-white rounded-[3rem] shadow-2xl p-12 border border-slate-100 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -ml-32 -mb-32"></div>

                    <div className="relative z-10">
                        <div className="w-20 h-20 bg-blue-600 text-white rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-blue-500/20">
                            <ShoppingBag size={40} />
                        </div>

                        <h2 className="text-4xl font-black text-slate-900 mb-6 tracking-tighter">
                            Você está sendo direcionado para nossa <span className="text-blue-600">Loja Oficial</span>
                        </h2>

                        <p className="text-slate-500 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
                            Para sua segurança e melhor experiência de checkout, utilizamos a plataforma segura da <strong>InfinitePay</strong>. Clique no botão abaixo para concluir sua compra.
                        </p>

                        <div className="flex flex-col items-center gap-4">
                            <a
                                href="https://loja.infinitepay.io/automatushome"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-5 rounded-2xl font-black text-lg flex items-center gap-3 shadow-2xl shadow-blue-500/30 transition-all hover:scale-105 active:scale-95 group"
                            >
                                ACESSAR LOJA AGORA
                                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                            </a>

                            <div className="flex items-center gap-2 text-slate-400 mt-4">
                                <ShieldCheck size={18} className="text-green-500" />
                                <span className="text-xs font-bold uppercase tracking-widest text-green-600">Pagamento 100% Seguro</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-12 text-slate-400 text-sm font-medium">
                    <p>Ambiente seguro criptografado pela InfinitePay</p>
                </div>
            </div>
        </div>
    );
};

export default InfiniteShop;
