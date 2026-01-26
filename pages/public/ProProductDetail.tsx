import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useStore } from '../../context/Store';
import {
    ShoppingCart, Star, ChevronRight, ShieldCheck,
    Truck, CreditCard, Settings, Info, Check, ArrowLeft, Heart
} from 'lucide-react';

const ProProductDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { storeProducts, storeServices, addToCart, favorites, toggleFavorite, isAuthenticated } = useStore();
    const [includeInstallation, setIncludeInstallation] = useState(false);
    const [product, setProduct] = useState<any>(null);

    const linkedService = product?.linkedServiceId
        ? storeServices.find(s => s.id === product.linkedServiceId)
        : null;

    useEffect(() => {
        const found = storeProducts.find(p => p.id === id);
        if (found) {
            setProduct(found);
            // Auto-enable if it's highly recommended but let user decide
            setIncludeInstallation(!!found.linkedServiceId);
        }
    }, [id, storeProducts]);

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-slate-500 font-medium">Carregando produto...</p>
                </div>
            </div>
        );
    }

    const installPrice = linkedService?.price || 0;

    const handleAddToCart = () => {
        const finalProduct = {
            ...product,
            price: product.price + (includeInstallation && linkedService ? installPrice : 0),
            name: includeInstallation && linkedService ? `${product.name} (+ ${linkedService.name})` : product.name
        };
        addToCart(finalProduct);
        navigate('/carrinho');
    };

    return (
        <div className="bg-[#f8f9fa] min-h-screen pb-20">
            <div className="bg-white border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        <button onClick={() => navigate('/loja')} className="hover:text-blue-600 transition-colors">Loja</button>
                        <ChevronRight size={10} />
                        <span className="text-slate-500">{product.category}</span>
                        <ChevronRight size={10} />
                        <span className="text-blue-600">{product.name}</span>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-slate-500 hover:text-slate-900 font-bold text-xs uppercase tracking-widest mb-8 transition-colors"
                >
                    <ArrowLeft size={16} /> Voltar para a loja
                </button>

                <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl shadow-slate-200/50 border border-slate-100">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        {/* Imagem do Produto */}
                        <div className="p-12 lg:p-20 bg-slate-50/50 flex items-center justify-center relative">
                            <img src={product.imageUrl} className="max-w-full max-h-[500px] object-contain drop-shadow-2xl" alt={product.name} />
                            <div className="absolute top-12 left-12">
                                <span className="bg-slate-900 text-white text-[10px] font-black px-4 py-1.5 rounded-full tracking-tighter uppercase">{product.category}</span>
                            </div>
                        </div>

                        {/* Detalhes e Compra */}
                        <div className="p-12 lg:p-20 flex flex-col">
                            <div className="flex items-center gap-4 mb-6">
                                <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full uppercase tracking-widest">
                                    {product.category}
                                </span>
                                <div className="flex gap-0.5 text-amber-400">
                                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                                </div>
                            </div>

                            <h1 className="text-4xl font-black text-slate-900 mb-6 leading-tight tracking-tighter uppercase">{product.name}</h1>
                            <p className="text-slate-500 text-lg mb-10 leading-relaxed font-medium">{product.description}</p>

                            {/* Informações Técnicas Rápidas */}
                            <div className="grid grid-cols-2 gap-6 mb-12">
                                <div className="bg-slate-50 p-4 rounded-2xl flex items-center gap-4 border border-slate-100">
                                    <div className="bg-white p-2.5 rounded-xl shadow-sm"><ShieldCheck className="text-blue-600" size={20} /></div>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black text-slate-400 uppercase">Garantia</span>
                                        <span className="text-sm font-bold text-slate-900 tracking-tight text-nowrap">12 Meses de Fábrica</span>
                                    </div>
                                </div>
                                <div className="bg-slate-50 p-4 rounded-2xl flex items-center gap-4 border border-slate-100">
                                    <div className="bg-white p-2.5 rounded-xl shadow-sm"><Truck className="text-blue-600" size={20} /></div>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black text-slate-400 uppercase">Entrega</span>
                                        <span className="text-sm font-bold text-slate-900 tracking-tight">Frete Grátis</span>
                                    </div>
                                </div>
                            </div>

                            {/* SERVIÇO DE INSTALAÇÃO (CONDICIONAL) */}
                            {linkedService && (
                                <div className="mb-10">
                                    <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-4">Serviços Disponíveis</h3>
                                    <div
                                        className={`group p-6 rounded-[2rem] border-2 transition-all cursor-pointer overflow-hidden relative ${includeInstallation ? 'border-blue-600 bg-blue-50/30' : 'border-slate-100 bg-white hover:border-slate-200'
                                            }`}
                                        onClick={() => setIncludeInstallation(!includeInstallation)}
                                    >
                                        <div className="flex items-center gap-5">
                                            <div className={`p-4 rounded-2xl transition-all ${includeInstallation ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-slate-100 text-slate-400'}`}>
                                                <Settings size={28} className={includeInstallation ? 'animate-spin-slow' : ''} />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between mb-1">
                                                    <h4 className="text-base font-black text-slate-900">{linkedService.name}</h4>
                                                    {includeInstallation && <Check className="text-blue-600" size={20} />}
                                                </div>
                                                <p className="text-xs text-slate-500 font-medium">{linkedService.description}</p>
                                                <div className="mt-2 flex items-center gap-3">
                                                    <span className="text-xl font-black text-slate-900">+ {installPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                                                    <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded font-black uppercase tracking-tighter">Vantagem Exclusiva Digital</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Checkout Final */}
                            <div className="mt-auto pt-10 border-t border-slate-100">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                                    <div>
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1 block">Total Investimento</span>
                                        <p className="text-5xl font-black text-slate-900 tracking-tighter">
                                            {(product.price + (includeInstallation ? installPrice : 0)).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                        </p>
                                        <div className="flex items-center gap-2 mt-2">
                                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Produto em estoque</span>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        {isAuthenticated && (
                                            <button
                                                onClick={() => toggleFavorite(product.id)}
                                                className={`p-5 rounded-2xl border-2 transition-all ${favorites.includes(product.id)
                                                    ? 'bg-red-50 border-red-200 text-red-500'
                                                    : 'bg-white border-slate-100 text-slate-300 hover:border-red-100 hover:text-red-400'
                                                    }`}
                                            >
                                                <Heart size={24} fill={favorites.includes(product.id) ? "currentColor" : "none"} />
                                            </button>
                                        )}
                                        <button
                                            onClick={handleAddToCart}
                                            className="bg-slate-900 hover:bg-blue-600 text-white px-10 py-5 rounded-2xl font-black flex items-center justify-center gap-3 shadow-2xl shadow-slate-200 transition-all hover:-translate-y-1 active:scale-95 group text-sm flex-1"
                                        >
                                            <ShoppingCart size={20} className="group-hover:scale-110 transition-transform" />
                                            ADICIONAR AO CARRINHO
                                        </button>
                                    </div>
                                </div>

                                <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-50 pt-8">
                                    <div className="flex flex-col items-center gap-2 grayscale hover:grayscale-0 transition-all opacity-40 hover:opacity-100">
                                        <CreditCard size={18} className="text-slate-400" />
                                        <span className="text-[9px] font-bold text-slate-400 uppercase">12x Fixas</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-2 grayscale hover:grayscale-0 transition-all opacity-40 hover:opacity-100 border-x border-slate-100">
                                        <ShieldCheck size={18} className="text-slate-400" />
                                        <span className="text-[9px] font-bold text-slate-400 uppercase">Site Seguro</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-2 grayscale hover:grayscale-0 transition-all opacity-40 hover:opacity-100">
                                        <Truck size={18} className="text-slate-400" />
                                        <span className="text-[9px] font-bold text-slate-400 uppercase">Rápido Envio</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PRODUTOS RELACIONADOS */}
                <div className="mt-24">
                    <div className="flex items-center justify-between mb-10">
                        <div>
                            <h3 className="text-2xl font-black text-slate-900 tracking-tighter uppercase">Também pode te interessar</h3>
                            <p className="text-slate-400 text-sm font-medium">Produtos similares da categoria {product.category}</p>
                        </div>
                        <Link to="/loja" className="text-blue-600 font-black text-xs uppercase tracking-widest hover:text-blue-700 transition-colors flex items-center gap-2">
                            Ver toda a loja <ArrowLeft className="rotate-180" size={14} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {storeProducts
                            .filter(p => p.category === product.category && p.id !== product.id)
                            .slice(0, 4)
                            .map(related => (
                                <div
                                    key={related.id}
                                    onClick={() => {
                                        navigate(`/produto/${related.id}`);
                                        window.scrollTo(0, 0);
                                    }}
                                    className="bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all cursor-pointer group p-6"
                                >
                                    <div className="aspect-square mb-6 bg-slate-50 rounded-xl p-4 flex items-center justify-center">
                                        <img src={related.imageUrl} alt={related.name} className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                                    </div>
                                    <h4 className="text-sm font-bold text-slate-900 mb-2 line-clamp-1 uppercase tracking-tight">{related.name}</h4>
                                    <p className="text-lg font-black text-blue-600 tracking-tighter">
                                        {related.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                    </p>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes spin-slow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                .animate-spin-slow { animation: spin-slow 8s linear infinite; }
            `}} />
        </div>
    );
};

export default ProProductDetail;
