import React, { useState } from 'react';
import { useStore } from '../../context/Store';
import {
    Star, ChevronRight, ShoppingCart, Heart
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProShop: React.FC = () => {
    const { storeProducts, addToCart, favorites, toggleFavorite, isAuthenticated } = useStore();
    const navigate = useNavigate();
    const [selectedCategory, setSelectedCategory] = useState('Todos');

    const categories = ['Todos', ...Array.from(new Set(storeProducts.map(p => p.category)))];

    const filteredProducts = storeProducts.filter(p => {
        return selectedCategory === 'Todos' || p.category === selectedCategory;
    });

    return (
        <div className="bg-[#f8f9fa] min-h-screen">
            {/* Sub-menu Categorias - Único elemento fixo no topo */}
            <div className="bg-white border-b border-slate-200 sticky top-16 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center gap-8 overflow-x-auto no-scrollbar">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`text-xs font-black uppercase tracking-[0.2em] whitespace-nowrap transition-all ${selectedCategory === cat
                                    ? 'text-blue-600 border-b-2 border-blue-600 pb-1'
                                    : 'text-slate-400 hover:text-slate-900'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">
                    <span>Home</span> <ChevronRight size={10} /> <span>Catálogo</span> <ChevronRight size={10} /> <span className="text-blue-600">{selectedCategory}</span>
                </div>

                {/* Grid de Produtos - Largura Total */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredProducts.map(product => (
                        <div
                            key={product.id}
                            onClick={() => navigate(`/produto/${product.id}`)}
                            className="bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] transition-all cursor-pointer group flex flex-col"
                        >
                            <div className="aspect-square relative p-8 bg-slate-50/50">
                                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700" />
                                <div className="absolute top-4 left-4">
                                    <span className="bg-slate-900 text-white text-[8px] font-black px-3 py-1.5 rounded-full tracking-tighter uppercase">{product.category || 'Premium'}</span>
                                </div>
                                {isAuthenticated && (
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            toggleFavorite(product.id);
                                        }}
                                        className={`absolute top-4 right-4 p-2.5 rounded-xl shadow-sm transition-all z-10 ${favorites.includes(product.id)
                                            ? 'bg-red-500 text-white shadow-red-200'
                                            : 'bg-white text-slate-300 hover:text-red-500'
                                            }`}
                                    >
                                        <Heart size={16} fill={favorites.includes(product.id) ? "currentColor" : "none"} />
                                    </button>
                                )}
                            </div>
                            <div className="p-8 flex-1 flex flex-col relative">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        addToCart(product);
                                    }}
                                    className="absolute -top-10 right-6 bg-slate-900 text-white p-4 rounded-2xl shadow-xl hover:bg-blue-600 transition-all hover:scale-110 active:scale-95 group/btn z-10"
                                    title="Adicionar ao Carrinho"
                                >
                                    <ShoppingCart size={20} className="group-hover/btn:rotate-12 transition-transform" />
                                </button>

                                <div className="flex gap-0.5 text-amber-400 mb-3">
                                    {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
                                </div>
                                <h3 className="text-sm font-bold text-slate-900 mb-4 line-clamp-2 leading-snug tracking-tight group-hover:text-blue-600 transition-colors uppercase">{product.name}</h3>
                                <div className="mt-auto">
                                    <p className="text-[10px] text-slate-300 font-bold uppercase tracking-tighter mb-1">A partir de</p>
                                    <div className="flex items-baseline gap-2">
                                        <p className="text-2xl font-black text-slate-900 tracking-tighter">{product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
                                    </div>
                                    <p className="text-[10px] text-green-600 font-black uppercase mt-2 bg-green-50 w-fit px-2 py-0.5 rounded">Instalação disponível</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProShop;
