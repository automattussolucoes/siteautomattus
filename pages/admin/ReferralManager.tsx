import React, { useState } from 'react';
import { useStore } from '../../context/Store';
import { analyzeProductLink } from '../../services/geminiService';
import { Product } from '../../types';
import { Plus, Trash2, Wand2, Loader2, Link as LinkIcon, AlertCircle, ShoppingBag } from 'lucide-react';

const ReferralManager: React.FC = () => {
    const { products, addProduct, deleteProduct } = useStore();
    const [urlInput, setUrlInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleMagicAdd = async () => {
        if (!urlInput) return;
        setLoading(true);
        setError('');

        try {
            const data = await analyzeProductLink(urlInput);

            const newProduct: Product = {
                id: crypto.randomUUID(),
                name: data.name,
                description: data.description,
                price: data.price,
                imageUrl: data.imageUrl || `https://picsum.photos/400/400?random=${Math.floor(Math.random() * 1000)}`,
                affiliateLink: urlInput,
                marketplace: data.marketplace,
                productType: data.productType
            };

            await addProduct(newProduct);
            setUrlInput('');
        } catch (err: any) {
            console.error('Erro na Importação Automática IA:', err);
            setError(`Falha ao extrair dados: ${err.message || 'Verifique a URL ou tente novamente'}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-slate-800">Gerenciador de Indicações</h1>
            </div>

            {/* Magic Import Section */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-blue-100">
                <h3 className="text-lg font-semibold text-slate-900 mb-2 flex items-center gap-2">
                    <Wand2 className="text-blue-600" size={20} />
                    Importação Automática (IA)
                </h3>
                <p className="text-sm text-slate-500 mb-4">
                    Cole um link da Amazon, Mercado Livre ou Shoppe. A IA extrairá a foto, nome, preço e categoria automaticamente.
                    <br />
                    <span className="text-[10px] font-medium text-blue-500">Dica: Use URLs completas (evite amzn.to encurtados se possível).</span>
                </p>

                <div className="flex gap-4">
                    <div className="flex-1 relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <LinkIcon className="h-5 w-5 text-slate-400" />
                        </div>
                        <input
                            type="url"
                            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-md leading-5 bg-white placeholder-slate-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            placeholder="Cole o link do produto aqui..."
                            value={urlInput}
                            onChange={(e) => setUrlInput(e.target.value)}
                        />
                    </div>
                    <button
                        onClick={handleMagicAdd}
                        disabled={loading || !urlInput}
                        className="bg-blue-600 text-white px-6 py-2 rounded-md font-medium hover:bg-blue-700 disabled:opacity-50 flex items-center transition-all min-w-[160px] justify-center"
                    >
                        {loading ? <Loader2 className="animate-spin mr-2" size={20} /> : <Plus size={20} className="mr-2" />}
                        {loading ? 'Analisando...' : 'Adicionar'}
                    </button>
                </div>
                {error && (
                    <div className="flex items-center gap-2 mt-3 text-red-600 bg-red-50 p-2 rounded-md text-sm font-medium">
                        <AlertCircle size={16} />
                        {error}
                    </div>
                )}
            </div>

            {/* Product List Table */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-200">
                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Produto</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Categoria</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Loja</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Preço</th>
                            <th className="px-6 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Ações</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                        {products.map((product) => (
                            <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center">
                                        <div className="h-12 w-12 flex-shrink-0">
                                            <img className="h-12 w-12 rounded-lg shadow-sm object-cover bg-slate-100 border border-slate-200" src={product.imageUrl} alt="" />
                                        </div>
                                        <div className="ml-4">
                                            <div className="text-sm font-bold text-slate-900 line-clamp-2 max-w-xs">{product.name}</div>
                                            <a href={product.affiliateLink} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-500 hover:underline mt-0.5 block truncate max-w-[200px]">
                                                {product.affiliateLink}
                                            </a>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className="px-2.5 py-0.5 inline-flex text-xs leading-5 font-bold rounded-full bg-slate-100 text-slate-700">
                                        {product.productType}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2.5 py-0.5 inline-flex text-xs leading-5 font-bold rounded-full border ${product.marketplace === 'Amazon' ? 'bg-[#FF9900]/10 text-[#FF9900] border-[#FF9900]/20' :
                                        product.marketplace === 'Mercado Livre' ? 'bg-[#FFF159]/20 text-yellow-700 border-yellow-300' :
                                            'bg-slate-100 text-slate-800 border-slate-200'
                                        }`}>
                                        {product.marketplace}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700 font-bold">
                                    {product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button
                                        onClick={() => deleteProduct(product.id)}
                                        className="text-red-500 hover:text-white hover:bg-red-500 p-2 rounded-lg transition-colors"
                                        title="Excluir produto"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {products.length === 0 && (
                            <tr>
                                <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                                    <div className="flex flex-col items-center justify-center">
                                        <ShoppingBag size={48} className="mb-4 opacity-20" />
                                        <p className="font-medium">Nenhuma indicação cadastrada ainda.</p>
                                        <p className="text-sm">Use a ferramenta de importação acima para começar.</p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ReferralManager;
