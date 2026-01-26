import React, { useState } from 'react';
import { useStore } from '../../context/Store';
import {
    Trash2, Plus, Minus, ArrowLeft,
    CreditCard, ShoppingBag, CheckCircle,
    Loader2, ChevronRight, Truck, ShieldCheck
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const CartPage: React.FC = () => {
    const {
        cart, removeFromCart, updateCartQuantity,
        clearCart, createOrder, isAuthenticated,
        customerProfile
    } = useStore();
    const navigate = useNavigate();
    const [isProcessing, setIsProcessing] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState<string | null>(null);

    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const shipping = subtotal > 500 ? 0 : 45.00;
    const total = subtotal + shipping;

    const handleCheckout = async () => {
        if (!isAuthenticated) {
            navigate('/admin/login');
            return;
        }

        setIsProcessing(true);
        try {
            const orderId = await createOrder({
                total: total,
                shippingAddress: customerProfile?.address || "Endereço não informado",
                items: cart.map(item => ({
                    id: Math.random().toString(36).substr(2, 9),
                    productId: item.id,
                    productName: item.name,
                    quantity: item.quantity,
                    price: item.price,
                    imageUrl: item.imageUrl
                }))
            });
            setOrderSuccess(orderId);
            clearCart();
        } catch (error) {
            console.error("Erro ao finalizar pedido:", error);
            alert("Ocorreu um erro ao processar seu pedido. Tente novamente.");
        } finally {
            setIsProcessing(false);
        }
    };

    if (orderSuccess) {
        return (
            <div className="bg-slate-50 min-h-screen pt-32 pb-20 px-4">
                <div className="max-w-2xl mx-auto text-center">
                    <div className="bg-white rounded-[3rem] p-16 shadow-2xl border border-slate-100 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-green-500"></div>
                        <div className="w-24 h-24 bg-green-50 text-green-500 rounded-[2rem] flex items-center justify-center mx-auto mb-10">
                            <CheckCircle size={56} />
                        </div>
                        <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter uppercase">Pedido Realizado!</h2>
                        <p className="text-xl text-slate-500 mb-4 font-medium">Obrigado pela sua compra. Sucesso garantido!</p>
                        <p className="text-slate-400 mb-12">Seu pedido <span className="text-slate-900 font-bold uppercase">#{orderSuccess.slice(0, 8)}</span> está sendo processado.</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Link
                                to="/conta"
                                className="bg-slate-900 text-white px-8 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-600 transition-all flex items-center justify-center gap-2"
                            >
                                Acompanhar Pedido <ChevronRight size={18} />
                            </Link>
                            <Link
                                to="/loja"
                                className="bg-slate-50 text-slate-600 px-8 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all flex items-center justify-center"
                            >
                                Continuar Comprando
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (cart.length === 0) {
        return (
            <div className="bg-slate-50 min-h-screen pt-32 pb-20 px-4">
                <div className="max-w-2xl mx-auto text-center">
                    <div className="bg-white rounded-[3rem] p-12 shadow-sm border border-slate-100 flex flex-col items-center">
                        <div className="bg-slate-50 p-8 rounded-full mb-8 text-slate-300">
                            <ShoppingBag size={80} />
                        </div>
                        <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tighter uppercase">Seu carrinho está vazio</h2>
                        <p className="text-lg text-slate-500 mb-10 leading-relaxed font-medium">
                            Parece que você ainda não adicionou nenhum produto incrível da nossa loja. Que tal começar a transformar sua casa agora?
                        </p>
                        <Link to="/loja" className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-500 transition-all shadow-xl shadow-blue-200 flex items-center gap-3">
                            <ArrowLeft size={18} /> Explorar Loja
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-slate-50 min-h-screen pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div className="flex items-center gap-4">
                        <Link to="/loja" className="p-3 bg-white rounded-2xl text-slate-400 hover:text-blue-600 transition-colors shadow-sm border border-slate-100">
                            <ArrowLeft size={24} />
                        </Link>
                        <div>
                            <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase leading-none">Meu Carrinho</h1>
                            <p className="text-slate-400 font-medium mt-1 uppercase text-[10px] tracking-widest">{cart.length} itens selecionados</p>
                        </div>
                    </div>
                    {isAuthenticated && (
                        <div className="flex items-center gap-3 px-6 py-3 bg-blue-50 border border-blue-100 rounded-2xl">
                            <Truck size={20} className="text-blue-600" />
                            <p className="text-xs font-bold text-blue-900 uppercase tracking-tight">Entrega para: <span className="text-blue-600">{customerProfile?.name}</span></p>
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
                            {cart.map((item) => (
                                <div key={item.id} className="p-8 flex flex-col md:flex-row items-center gap-8 border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors group">
                                    <div className="w-full md:w-36 aspect-square rounded-[2rem] overflow-hidden bg-white p-4 shadow-sm border border-slate-100 flex-shrink-0 group-hover:scale-105 transition-transform duration-500">
                                        <img src={item.imageUrl} alt={item.name} className="w-full h-full object-contain" />
                                    </div>

                                    <div className="flex-1 text-center md:text-left">
                                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                                            <div>
                                                <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1 block">{item.category}</span>
                                                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">{item.name}</h3>
                                            </div>
                                            <p className="text-2xl font-black text-slate-900 tracking-tighter">
                                                {(item.price * item.quantity).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                            </p>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center bg-white border border-slate-100 rounded-2xl p-1.5 shadow-sm">
                                                <button
                                                    onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                                                    className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                                                >
                                                    <Minus size={18} />
                                                </button>
                                                <span className="w-12 text-center font-black text-slate-900 text-lg">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                                                    className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                                                >
                                                    <Plus size={18} />
                                                </button>
                                            </div>

                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="flex items-center gap-2 text-slate-300 hover:text-red-500 font-bold text-[10px] uppercase tracking-widest transition-colors"
                                            >
                                                <Trash2 size={18} /> Remover Item
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 px-10">
                            <Link to="/loja" className="text-slate-400 font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:text-blue-600 transition-colors">
                                <ArrowLeft size={16} /> Continuar Comprando
                            </Link>
                            <button
                                onClick={clearCart}
                                className="text-slate-300 font-bold text-[10px] uppercase tracking-widest hover:text-red-500 transition-colors flex items-center gap-2"
                            >
                                <Trash2 size={16} /> Limpar meu carrinho
                            </button>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl sticky top-32 overflow-hidden">
                            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl -mr-20 -mt-20"></div>

                            <h2 className="text-2xl font-black mb-10 tracking-tighter uppercase">Resumo</h2>

                            <div className="space-y-6 mb-10">
                                <div className="flex justify-between text-slate-400 font-bold uppercase text-[10px] tracking-widest">
                                    <span>Subtotal do Pedido</span>
                                    <span className="text-base text-white">{subtotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                                </div>
                                <div className="flex justify-between text-slate-400 font-bold uppercase text-[10px] tracking-widest">
                                    <span>Frete Estimado</span>
                                    <span className={shipping === 0 ? 'text-green-400 text-sm' : 'text-base text-white'}>
                                        {shipping === 0 ? 'FRETE GRÁTIS' : shipping.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                    </span>
                                </div>
                                <div className="pt-8 border-t border-slate-800 flex justify-between items-end">
                                    <div>
                                        <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] mb-1 block">Valor Total</span>
                                        <span className="text-4xl font-black text-white tracking-tighter">
                                            {total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <button
                                    onClick={handleCheckout}
                                    disabled={isProcessing}
                                    className="w-full bg-blue-600 text-white py-6 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-500 transition-all shadow-xl shadow-blue-900/40 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group"
                                >
                                    {isProcessing ? (
                                        <Loader2 size={18} className="animate-spin" />
                                    ) : (
                                        <>
                                            <CreditCard size={18} /> Finalizar Compra
                                        </>
                                    )}
                                </button>

                                <div className="flex items-center justify-center gap-2 text-[10px] text-slate-500 uppercase tracking-widest font-black py-4">
                                    <ShieldCheck size={14} className="text-green-500/50" />
                                    Pagamento Seguro via Automattus Pay
                                </div>
                            </div>

                            <div className="mt-8 pt-8 border-t border-slate-800 space-y-4">
                                <div className="flex items-center gap-4 text-slate-400 group">
                                    <div className="p-3 bg-slate-800 rounded-xl group-hover:bg-blue-600/20 transition-colors">
                                        <Truck size={20} className="text-blue-400" />
                                    </div>
                                    <p className="text-[10px] font-bold uppercase tracking-tight leading-relaxed">Envio Prioritário com Código de Rastreamento</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
