import React from 'react';
import { useStore } from '../../context/Store';
import { ExternalLink, Tag, ShoppingBag } from 'lucide-react';

const LinksPage: React.FC = () => {
    const { products } = useStore();

    return (
        <div className="min-h-screen bg-slate-50 pt-20 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-4">
                        Links <span className="text-blue-600">&</span> Indicações
                    </h1>
                    <p className="text-slate-500 font-medium max-w-2xl mx-auto">
                        Uma seleção curada de produtos e ferramentas que recomendamos para seus projetos.
                    </p>
                </div>

                {products.length === 0 ? (
                    <div className="text-center py-20">
                        <div className="bg-white p-8 rounded-full inline-block shadow-sm mb-6">
                            <ShoppingBag size={48} className="text-slate-300" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">Nada por aqui ainda</h3>
                        <p className="text-slate-500">Estamos preparando nossa lista de indicações.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group flex flex-col"
                            >
                                <div className="aspect-[4/3] bg-slate-100 relative overflow-hidden">
                                    <img
                                        src={product.imageUrl}
                                        alt={product.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute top-3 right-3">
                                        <span className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider text-slate-800 shadow-sm border border-white/50">
                                            {product.marketplace}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-5 flex-1 flex flex-col">
                                    <div className="flex items-center gap-2 mb-3">
                                        <Tag size={12} className="text-blue-500" />
                                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                                            {product.productType}
                                        </span>
                                    </div>

                                    <h3 className="font-bold text-slate-900 text-lg leading-tight mb-4 line-clamp-2 flex-1">
                                        {product.name}
                                    </h3>

                                    <a
                                        href={product.affiliateLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-auto w-full bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-blue-200"
                                    >
                                        <span>Acessar Link</span>
                                        <ExternalLink size={16} />
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default LinksPage;
