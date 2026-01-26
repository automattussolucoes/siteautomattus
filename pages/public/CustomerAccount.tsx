import React, { useState } from 'react';
import { useStore } from '../../context/Store';
import {
    User, Package, Heart, MapPin,
    LogOut, ChevronRight, ShoppingBag,
    Clock, CheckCircle, Truck, ExternalLink,
    AlertCircle, Settings, ArrowLeft
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const CustomerAccount: React.FC = () => {
    const {
        customerProfile, userOrders, favorites, storeProducts,
        toggleFavorite, logout, isAuthenticated
    } = useStore();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'favorites' | 'profile'>('overview');

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white px-4">
                <div className="max-w-sm w-full">
                    <div className="text-center">
                        <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-3xl flex items-center justify-center mx-auto mb-6">
                            <User size={32} />
                        </div>
                        <h2 className="text-2xl font-black text-slate-900 mb-2 tracking-tighter uppercase">Minha Conta</h2>
                        <p className="text-slate-500 mb-8 text-sm font-medium">Acesse seu painel para gerenciar pedidos e favoritos.</p>
                        <button
                            onClick={() => navigate('/admin/login')}
                            className="w-full bg-slate-900 text-white py-4 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-600 transition-all shadow-lg shadow-slate-100"
                        >
                            Fazer Login
                        </button>
                        <Link to="/loja" className="inline-flex items-center gap-2 mt-6 text-slate-400 font-bold text-[10px] uppercase tracking-widest hover:text-blue-600 transition-colors">
                            <ArrowLeft size={14} /> Voltar para a Loja
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const favoriteProducts = storeProducts.filter(p => favorites.includes(p.id));

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    return (
        <div className="bg-white min-h-screen pb-24">
            {/* Minimalist Header */}
            <div className="pt-32 pb-12 px-4 border-b border-slate-50 overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8">
                    <div className="flex items-center gap-6">
                        <div className="w-16 h-16 rounded-[1.5rem] bg-slate-50 flex items-center justify-center border border-slate-100">
                            {customerProfile?.avatarUrl ? (
                                <img src={customerProfile.avatarUrl} alt={customerProfile.name} className="w-full h-full object-cover rounded-[1.4rem]" />
                            ) : (
                                <User size={28} className="text-slate-300" />
                            )}
                        </div>
                        <div>
                            <h1 className="text-2xl font-black text-slate-900 tracking-tighter uppercase">{customerProfile?.name || 'Cliente'}</h1>
                            <p className="text-slate-400 text-xs font-medium">{customerProfile?.email}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setActiveTab('profile')}
                            className="flex items-center gap-2 px-6 py-3 bg-slate-50 text-slate-600 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-100 transition-all border border-slate-100"
                        >
                            <Settings size={14} /> Ajustes
                        </button>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-6 py-3 text-slate-400 hover:text-red-500 font-black text-[10px] uppercase tracking-widest transition-colors"
                        >
                            <LogOut size={14} /> Sair
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 mt-12">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Lateral Navigation (Direct & Clean) */}
                    <aside className="lg:w-64 flex-shrink-0">
                        <nav className="flex flex-col gap-2 sticky top-32">
                            {[
                                { id: 'overview', icon: <LayoutDashboard size={18} />, label: 'Resumo' },
                                { id: 'orders', icon: <Package size={18} />, label: 'Meus Pedidos' },
                                { id: 'favorites', icon: <Heart size={18} />, label: 'Favoritos' },
                                { id: 'profile', icon: <MapPin size={18} />, label: 'Meus Dados' }
                            ].map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as any)}
                                    className={`flex items-center gap-3 px-6 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all text-left ${activeTab === tab.id
                                        ? 'bg-slate-900 text-white shadow-xl shadow-slate-200'
                                        : 'text-slate-400 hover:text-slate-900 hover:bg-slate-50'
                                        }`}
                                >
                                    <span className={activeTab === tab.id ? 'text-blue-400' : ''}>{tab.icon}</span>
                                    {tab.label}
                                </button>
                            ))}
                        </nav>
                    </aside>

                    {/* Content Area */}
                    <main className="flex-1">
                        {/* VISÃO GERAL */}
                        {activeTab === 'overview' && (
                            <div className="space-y-12">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col justify-between min-h-[220px]">
                                        <div>
                                            <span className="text-[9px] font-black text-blue-600 uppercase tracking-widest block mb-4">Atividade Recente</span>
                                            {userOrders.length > 0 ? (
                                                <div>
                                                    <h4 className="font-bold text-slate-900 mb-1 uppercase text-sm">Pedido #{userOrders[0].id.slice(0, 8)}</h4>
                                                    <p className="text-slate-400 text-xs font-medium mb-6">{new Date(userOrders[0].date).toLocaleDateString('pt-BR')}</p>
                                                    <p className="text-2xl font-black text-slate-900">{userOrders[0].total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
                                                </div>
                                            ) : (
                                                <p className="text-slate-400 text-sm font-medium">Nenhum pedido realizado.</p>
                                            )}
                                        </div>
                                        <button onClick={() => setActiveTab('orders')} className="text-slate-900 font-black text-[9px] uppercase tracking-widest flex items-center gap-2 hover:text-blue-600 transition-all mt-6">Ver histórico integral <ChevronRight size={12} /></button>
                                    </div>

                                    <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col justify-between min-h-[220px]">
                                        <div>
                                            <span className="text-[9px] font-black text-red-500 uppercase tracking-widest block mb-4">Interesse</span>
                                            <p className="text-4xl font-black text-slate-900 mb-2">{favorites.length}</p>
                                            <p className="text-slate-400 text-sm font-medium">Produtos em sua lista de desejos individuais.</p>
                                        </div>
                                        <button onClick={() => setActiveTab('favorites')} className="text-slate-900 font-black text-[9px] uppercase tracking-widest flex items-center gap-2 hover:text-blue-600 transition-all mt-6">Acessar favoritos <ChevronRight size={12} /></button>
                                    </div>
                                </div>

                            </div>
                        )}

                        {/* MEUS PEDIDOS */}
                        {activeTab === 'orders' && (
                            <div className="space-y-8">
                                <h2 className="text-2xl font-black text-slate-900 tracking-tighter uppercase mb-6">Meus Pedidos</h2>
                                {userOrders.length === 0 ? (
                                    <div className="bg-slate-50 p-20 rounded-[3rem] text-center border-2 border-dashed border-slate-100">
                                        <p className="text-slate-400 font-medium italic">Sua lista de compras está aguardando sua primeira escolha.</p>
                                        <Link to="/loja" className="inline-block mt-8 bg-slate-900 text-white px-8 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest">Explorar Catálogo</Link>
                                    </div>
                                ) : (
                                    userOrders.map(order => (
                                        <div key={order.id} className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden hover:border-blue-500/10 transition-colors">
                                            <div className="p-10">
                                                <div className="flex flex-wrap items-center justify-between gap-8 mb-10">
                                                    <div className="flex gap-10">
                                                        <div>
                                                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">ID do Pedido</span>
                                                            <p className="font-bold text-slate-900 text-sm">#{order.id.slice(0, 8).toUpperCase()}</p>
                                                        </div>
                                                        <div>
                                                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">Status</span>
                                                            <span className="bg-slate-50 text-slate-600 text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-tighter border border-slate-100">{order.status}</span>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">Total Geral</span>
                                                        <p className="text-xl font-black text-slate-900">{order.total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
                                                    </div>
                                                </div>

                                                <div className="space-y-6">
                                                    {order.items.map(item => (
                                                        <div key={item.id} className="flex items-center gap-6 p-4 bg-slate-50/50 rounded-[1.5rem] border border-slate-50">
                                                            <div className="w-12 h-12 bg-white rounded-xl overflow-hidden p-2 shadow-sm">
                                                                <img src={item.imageUrl} alt={item.productName} className="w-full h-full object-contain" />
                                                            </div>
                                                            <div className="flex-1">
                                                                <h5 className="font-bold text-slate-900 text-xs uppercase tracking-tight line-clamp-1">{item.productName}</h5>
                                                                <p className="text-slate-400 text-[10px] font-medium">Qtd: {item.quantity}</p>
                                                            </div>
                                                            <div className="text-right">
                                                                <p className="font-black text-slate-900 text-sm">{item.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        )}

                        {/* FAVORITOS */}
                        {activeTab === 'favorites' && (
                            <div className="space-y-8">
                                <h2 className="text-2xl font-black text-slate-900 tracking-tighter uppercase mb-6">Lista de Desejos</h2>
                                {favoriteProducts.length === 0 ? (
                                    <div className="bg-slate-50 p-20 rounded-[3rem] text-center border-2 border-dashed border-slate-100">
                                        <p className="text-slate-400 font-medium italic">Ainda não há produtos salvos em seus favoritos.</p>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                        {favoriteProducts.map(product => (
                                            <div key={product.id} className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden hover:shadow-2xl transition-all group p-6 relative">
                                                <button
                                                    onClick={() => toggleFavorite(product.id)}
                                                    className="absolute top-4 right-4 z-10 p-2.5 bg-white text-slate-200 hover:text-red-500 rounded-xl transition-all shadow-sm border border-slate-50"
                                                >
                                                    <Heart size={18} fill={favorites.includes(product.id) ? "currentColor" : "none"} className={favorites.includes(product.id) ? 'text-red-500' : ''} />
                                                </button>
                                                <div onClick={() => navigate(`/produto/${product.id}`)} className="cursor-pointer">
                                                    <div className="aspect-square mb-6 bg-slate-50 rounded-[2rem] p-6 flex items-center justify-center relative border border-slate-50">
                                                        <img src={product.imageUrl} alt={product.name} className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500" />
                                                    </div>
                                                    <span className="text-[8px] font-black text-blue-600 block uppercase tracking-widest mb-1">{product.category}</span>
                                                    <h4 className="text-sm font-bold text-slate-900 mb-2 line-clamp-1 uppercase tracking-tight">{product.name}</h4>
                                                    <p className="text-lg font-black text-slate-900 tracking-tighter mb-6">{product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
                                                    <button className="w-full bg-slate-50 text-slate-900 py-4 rounded-xl font-black text-[9px] uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all border border-slate-100">Visualizar Detalhes</button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* PERFIL E ENDEREÇO */}
                        {activeTab === 'profile' && (
                            <div className="space-y-12">
                                <section>
                                    <h2 className="text-2xl font-black text-slate-900 tracking-tighter uppercase mb-6">Meus Dados</h2>
                                    <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <div className="space-y-2">
                                                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Nome Completo</label>
                                                <input
                                                    type="text"
                                                    defaultValue={customerProfile?.name}
                                                    className="w-full p-4 bg-slate-50 border border-slate-50 rounded-xl focus:bg-white focus:ring-1 focus:ring-blue-500 outline-none font-bold text-slate-900 transition-all"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">E-mail</label>
                                                <input type="email" defaultValue={customerProfile?.email} disabled className="w-full p-4 bg-slate-50 border border-transparent rounded-xl font-bold text-slate-300 cursor-not-allowed" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Telefone de Contato</label>
                                                <input type="text" defaultValue={customerProfile?.phone} placeholder="(00) 00000-0000" className="w-full p-4 bg-slate-50 border border-slate-50 rounded-xl focus:bg-white focus:ring-1 focus:ring-blue-500 outline-none font-bold text-slate-900 transition-all" />
                                            </div>
                                        </div>
                                        <div className="pt-6 border-t border-slate-50 flex justify-end">
                                            <button className="bg-slate-900 text-white px-10 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl shadow-slate-100">Atualizar Perfil</button>
                                        </div>
                                    </div>
                                </section>

                                <section>
                                    <div className="flex items-center justify-between mb-6">
                                        <h2 className="text-2xl font-black text-slate-900 tracking-tighter uppercase">Endereço</h2>
                                        <button className="text-blue-600 font-bold text-[10px] uppercase tracking-widest hover:underline">+ Adicionar</button>
                                    </div>
                                    <div className="bg-slate-50/50 p-8 rounded-[3rem] border border-slate-50 flex items-start gap-6">
                                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-300 shadow-sm border border-slate-100"><MapPin size={20} /></div>
                                        <div className="flex-1">
                                            <p className="font-bold text-slate-900 text-sm mb-1">Principal</p>
                                            <p className="text-slate-500 text-xs font-medium leading-relaxed italic">{customerProfile?.address || "Endereço não configurado."}</p>
                                        </div>
                                        <button className="text-slate-400 hover:text-slate-900 text-[10px] font-black uppercase tracking-widest transition-colors">Editar</button>
                                    </div>
                                </section>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default CustomerAccount;

const LayoutDashboard = ({ size, className }: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect width="7" height="9" x="3" y="3" rx="1" />
        <rect width="7" height="5" x="14" y="3" rx="1" />
        <rect width="7" height="9" x="14" y="12" rx="1" />
        <rect width="7" height="5" x="3" y="16" rx="1" />
    </svg>
);
