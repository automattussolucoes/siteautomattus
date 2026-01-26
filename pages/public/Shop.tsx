import React, { useState } from 'react';
import { useStore } from '../../context/Store';
import {
    ShoppingCart, Search, ArrowRight, Star,
    LayoutGrid, Zap, ShieldCheck, Music, Home, Package, ShoppingBag, MapPin
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Shop: React.FC = () => {
    const { storeProducts, addToCart, cart } = useStore();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('Todos');

    const categories = ['Todos', ...Array.from(new Set(storeProducts.map(p => p.category)))];

    const getCategoryIcon = (cat: string) => {
        switch (cat) {
            case 'Todos': return <LayoutGrid size={16} />;
            case 'Iluminação': return <Zap size={16} />;
            case 'Segurança': return <ShieldCheck size={16} />;
            case 'Entretenimento': return <Music size={16} />;
            case 'Residencial': return <Home size={16} />;
            default: return <Package size={16} />;
        }
    };

    const filteredProducts = storeProducts.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'Todos' || p.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Header com Glassmorphism */}
            <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-white/20 py-6 transition-all duration-500">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-8 items-center justify-between">
                        {/* Title */}
                        <div className="flex-shrink-0 group cursor-default">
                            <h1 className="text-3xl font-black text-slate-900 tracking-tighter flex items-center gap-3">
                                <div className="p-2 bg-blue-600 rounded-2xl text-white shadow-lg shadow-blue-500/20 group-hover:rotate-12 transition-transform">
                                    <ShoppingBag size={24} />
                                </div>
                                Automattus <span className="text-blue-600">Shop</span>
                            </h1>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Entrega Local em Natal-RN</span>
                            </div>
                        </div>

                        {/* Search and Filters */}
                        <div className="flex flex-col md:flex-row gap-4 items-center flex-1 justify-end w-full lg:w-auto">
                            <div className="relative w-full md:w-96 group">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                                <input
                                    type="text"
                                    placeholder="O que você quer automatizar hoje?"
                                    className="w-full pl-12 pr-4 py-3.5 bg-slate-100/50 border-2 border-transparent rounded-[1.25rem] focus:bg-white focus:border-blue-500/20 focus:ring-4 focus:ring-blue-500/5 transition-all outline-none text-slate-900 text-sm font-medium"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>

                            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto no-scrollbar scroll-smooth">
                                {categories.map(cat => (
                                    <button
                                        key={cat as string}
                                        onClick={() => setSelectedCategory(cat as string)}
                                        className={`px-6 py-3 rounded-2xl text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2 ${selectedCategory === cat
                                            ? 'bg-slate-900 text-white shadow-2xl shadow-slate-900/40 scale-105'
                                            : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-100 shadow-sm hover:border-blue-200'
                                            }`}
                                    >
                                        <span className={selectedCategory === cat ? 'text-blue-400' : 'text-slate-400'}>
                                            {getCategoryIcon(cat as string)}
                                        </span>
                                        {cat as string}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Product Grid */}
            <main className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                        {filteredProducts.map((product, index) => {
                            // High-end badge logic
                            const getBadge = () => {
                                if (index === 0) return { label: 'Lançamento', color: 'bg-blue-600' };
                                if (index === 1) return { label: 'Destaque', color: 'bg-indigo-600' };
                                if (product.stock < 10 && product.stock > 0) return { label: 'Poucas Unidades', color: 'bg-orange-600' };
                                return null;
                            };
                            const badge = getBadge();

                            return (
                                <div
                                    key={product.id}
                                    className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all duration-700 group flex flex-col opacity-0 animate-[fade-in-up_1s_ease-out_forwards]"
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    {/* Image Container */}
                                    <div className="aspect-[4/5] relative overflow-hidden bg-slate-50">
                                        <img
                                            src={product.imageUrl}
                                            alt={product.name}
                                            className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                                        />

                                        {badge && (
                                            <div className="absolute top-6 left-6 z-10">
                                                <span className={`${badge.color} text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl ring-4 ring-white/10`}>
                                                    {badge.label}
                                                </span>
                                            </div>
                                        )}

                                        {/* Quick Buy Card */}
                                        <div className="absolute inset-x-4 bottom-4 z-20 translate-y-24 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                                            <button
                                                onClick={() => addToCart(product)}
                                                className="w-full bg-white/90 backdrop-blur-xl text-slate-900 py-4 rounded-[1.5rem] font-bold shadow-2xl flex items-center justify-center gap-3 hover:bg-blue-600 hover:text-white transition-all transform hover:scale-[1.02] active:scale-95"
                                            >
                                                <ShoppingCart size={20} />
                                                <span>Compra Rápida</span>
                                            </button>
                                        </div>

                                        {/* Gradient Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-8 flex-1 flex flex-col">
                                        <div className="flex items-center gap-2 mb-4">
                                            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 border border-slate-100 px-2.5 py-1 rounded-lg">
                                                {product.category}
                                            </span>
                                            <div className="h-1 w-1 rounded-full bg-slate-200"></div>
                                            <div className="flex items-center gap-0.5 text-amber-500">
                                                <Star size={10} fill="currentColor" />
                                                <span className="text-[10px] font-black ml-0.5 text-slate-900">4.9</span>
                                            </div>
                                        </div>

                                        <h3 className="text-xl font-bold text-slate-900 mb-3 leading-tight group-hover:text-blue-600 transition-colors uppercase tracking-tight">{product.name}</h3>
                                        <p className="text-sm text-slate-500 line-clamp-2 mb-8 leading-relaxed font-medium">{product.description}</p>

                                        <div className="mt-auto flex items-end justify-between">
                                            <div>
                                                <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest block mb-1">Preço exclusivo</span>
                                                <p className="text-2xl font-black text-slate-900 lg:text-3xl tracking-tighter">
                                                    {product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                                </p>
                                            </div>
                                            <button
                                                onClick={() => addToCart(product)}
                                                className="w-14 h-14 bg-slate-50 text-slate-900 rounded-[1.5rem] flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all shadow-sm shadow-slate-200 hover:shadow-blue-500/20 group-hover:rotate-6 active:scale-90"
                                            >
                                                <ArrowRight size={24} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {filteredProducts.length === 0 && (
                        <div className="text-center py-40 bg-white rounded-[3.5rem] border border-slate-100 shadow-inner mt-10">
                            <div className="bg-slate-50 inline-flex p-12 rounded-[2.5rem] mb-8 text-slate-200">
                                <Search size={64} strokeWidth={1.5} />
                            </div>
                            <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Seleção Esgotada</h3>
                            <p className="text-slate-500 max-w-sm mx-auto font-medium text-lg leading-relaxed mb-10">Essa categoria premium está em reposição ou sua busca não retornou resultados.</p>
                            <button
                                onClick={() => { setSearchTerm(''); setSelectedCategory('Todos'); }}
                                className="bg-slate-900 text-white px-10 py-4 rounded-[1.5rem] font-bold hover:bg-blue-600 transition-all shadow-2xl"
                            >
                                Resetar Experiência
                            </button>
                        </div>
                    )}
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
                    <div className="bg-slate-900 rounded-[3.5rem] p-12 md:p-20 relative overflow-hidden shadow-2xl">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] -mb-24 -mr-24"></div>
                        <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
                            <div className="text-white">
                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-6">
                                    <MapPin size={14} className="text-blue-400" />
                                    <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Presença Local</span>
                                </div>
                                <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-8 leading-[0.9]">Visite nosso <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">Labs em Natal.</span></h2>
                                <p className="text-slate-400 text-lg font-medium leading-relaxed mb-10 max-w-md">
                                    Não somos apenas uma loja online. Temos um laboratório técnico em Natal-RN para garantir que cada produto seja testado e configurado para sua melhor experiência.
                                </p>
                                <div className="flex flex-col gap-4">
                                    <div className="flex items-center gap-4 text-white font-bold">
                                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-blue-500">
                                            <Zap size={20} />
                                        </div>
                                        <span>Configuração Grátis em Natal</span>
                                    </div>
                                    <div className="flex items-center gap-4 text-white font-bold">
                                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-blue-500">
                                            <ShieldCheck size={20} />
                                        </div>
                                        <span>Garantia Local Imediata</span>
                                    </div>
                                </div>
                            </div>
                            <div className="aspect-square relative rounded-[3rem] overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1581092921461-7023783bd823?auto=format&fit=crop&w=800&q=80"
                                    alt="Technical Lab"
                                    className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 transition-all duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                                <div className="absolute bottom-8 left-8">
                                    <p className="text-white font-black text-xl uppercase tracking-tighter">Nosso Ecossistema</p>
                                    <p className="text-blue-400 text-sm font-bold uppercase tracking-widest">Petrópolis, Natal-RN</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Floating Shopping Cart */}
            <Link to="/carrinho" className="fixed bottom-10 right-10 z-50 group">
                <div className="absolute inset-0 bg-blue-600 rounded-[2.5rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                <div className="relative bg-slate-900 text-white w-20 h-20 rounded-[2.25rem] flex items-center justify-center shadow-2xl transition-all group-hover:scale-110 group-hover:-rotate-3 active:scale-95">
                    <div className="relative">
                        <ShoppingCart size={32} />
                        {cart.length > 0 && (
                            <span className="absolute -top-3 -right-3 bg-blue-600 text-white w-8 h-8 rounded-2xl flex items-center justify-center text-xs font-black ring-4 ring-slate-900 animate-pulse">
                                {cart.reduce((acc, item) => acc + item.quantity, 0)}
                            </span>
                        )}
                    </div>
                </div>
            </Link>

            {/* Injection de Estilos para Animação */}
            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(40px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .no-scrollbar::-webkit-scrollbar { display: none; }
                .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
            `}} />
        </div>
    );
};

export default Shop;
