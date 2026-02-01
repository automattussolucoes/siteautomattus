import React, { useState } from 'react';
import { useStore } from '../../context/Store';
import { Product } from '../../types';
import { Plus, Trash2, Edit2, Link as LinkIcon, Tag, Store as StoreIcon, Upload, X, Loader2 } from 'lucide-react';
import { supabase } from '../../services/supabase';

const LinksManager: React.FC = () => {
    const { products, addProduct, updateProduct, deleteProduct } = useStore();
    const [formData, setFormData] = useState({
        id: '',
        name: '',
        category: '',
        marketplace: '',
        imageUrl: '',
        link: ''
    });
    const [isEditing, setIsEditing] = useState(false);
    const [uploading, setUploading] = useState(false);

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        try {
            const fileExt = file.name.split('.').pop();
            const fileName = `${Math.random()}.${fileExt}`;
            const filePath = `links/${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('store-images')
                .upload(filePath, file);

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from('store-images')
                .getPublicUrl(filePath);

            setFormData({ ...formData, imageUrl: publicUrl });
        } catch (error) {
            console.error('Erro no upload:', error);
            alert('Falha ao subir imagem. Verifique se o bucket "store-images" existe e é público no Supabase.');
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.link) return;

        const productData: Product = {
            id: formData.id || crypto.randomUUID(),
            name: formData.name,
            description: '',
            price: 0,
            imageUrl: formData.imageUrl || 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=400&q=80',
            affiliateLink: formData.link,
            marketplace: (formData.marketplace as any) || 'Outro',
            productType: formData.category || 'Geral'
        };

        if (isEditing) {
            await updateProduct(productData);
            setIsEditing(false);
        } else {
            await addProduct(productData);
        }

        setFormData({
            id: '',
            name: '',
            category: '',
            marketplace: '',
            imageUrl: '',
            link: ''
        });
    };

    const handleEdit = (product: Product) => {
        setFormData({
            id: product.id,
            name: product.name,
            category: product.productType,
            marketplace: product.marketplace,
            imageUrl: product.imageUrl,
            link: product.affiliateLink
        });
        setIsEditing(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancel = () => {
        setFormData({
            id: '',
            name: '',
            category: '',
            marketplace: '',
            imageUrl: '',
            link: ''
        });
        setIsEditing(false);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-slate-800">Gerenciador de Links</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Manual Form */}
                <div className="lg:col-span-1">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 sticky top-6">
                        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                            {isEditing ? <Edit2 className="text-blue-600" size={20} /> : <Plus className="text-blue-600" size={20} />}
                            {isEditing ? 'Editar Link' : 'Novo Link'}
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Nome do Produto</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                    placeholder="Ex: IPhone 15 Pro"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Categoria</label>
                                <div className="relative">
                                    <Tag className="absolute left-3 top-2.5 text-slate-400" size={16} />
                                    <input
                                        type="text"
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        className="w-full pl-9 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                        placeholder="Ex: Smartphones"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Marketplace</label>
                                <div className="relative">
                                    <StoreIcon className="absolute left-3 top-2.5 text-slate-400" size={16} />
                                    <input
                                        type="text"
                                        name="marketplace"
                                        value={formData.marketplace}
                                        onChange={handleChange}
                                        className="w-full pl-9 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                        placeholder="Ex: Amazon"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Foto do Produto</label>
                                <div className="relative group">
                                    {formData.imageUrl ? (
                                        <div className="relative rounded-lg overflow-hidden aspect-video bg-slate-50 border border-slate-200">
                                            <img src={formData.imageUrl} className="w-full h-full object-cover" />
                                            <button
                                                type="button"
                                                onClick={() => setFormData({ ...formData, imageUrl: '' })}
                                                className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm p-1.5 rounded-md text-red-500 shadow-sm opacity-0 group-hover:opacity-100 transition-all hover:bg-white"
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                    ) : (
                                        <label className="flex flex-col items-center justify-center h-32 bg-slate-50 border-2 border-dashed border-slate-300 rounded-lg cursor-pointer hover:bg-slate-100 transition-all hover:border-blue-400">
                                            {uploading ? (
                                                <Loader2 size={24} className="text-blue-500 animate-spin" />
                                            ) : (
                                                <>
                                                    <Upload size={24} className="text-slate-400 mb-2" />
                                                    <span className="text-[10px] font-bold text-slate-400 uppercase">Enviar Imagem</span>
                                                </>
                                            )}
                                            <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} disabled={uploading} />
                                        </label>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Link de Afiliado</label>
                                <div className="relative">
                                    <LinkIcon className="absolute left-3 top-2.5 text-slate-400" size={16} />
                                    <input
                                        type="url"
                                        name="link"
                                        value={formData.link}
                                        onChange={handleChange}
                                        className="w-full pl-9 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                        placeholder="https://..."
                                        required
                                    />
                                </div>
                            </div>

                            <div className="flex gap-2">
                                {isEditing && (
                                    <button
                                        type="button"
                                        onClick={handleCancel}
                                        className="w-1/3 bg-slate-100 text-slate-600 font-bold py-3 rounded-lg hover:bg-slate-200 transition-colors"
                                    >
                                        Cancelar
                                    </button>
                                )}
                                <button
                                    type="submit"
                                    className={`flex-1 bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 ${isEditing ? 'w-2/3' : 'w-full'}`}
                                >
                                    {isEditing ? 'Salvar Alterações' : 'Cadastrar Link'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* List */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                            <h3 className="font-bold text-slate-700">Links Cadastrados ({products.length})</h3>
                        </div>

                        {products.length === 0 ? (
                            <div className="p-12 text-center text-slate-400">
                                <LinkIcon size={48} className="mx-auto mb-4 opacity-20" />
                                <p>Nenhum link cadastrado.</p>
                            </div>
                        ) : (
                            <div className="divide-y divide-slate-100">
                                {products.map((product) => (
                                    <div key={product.id} className="p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors group">
                                        <img
                                            src={product.imageUrl}
                                            alt={product.name}
                                            className="w-16 h-16 rounded-lg object-cover bg-slate-100 border border-slate-200"
                                        />
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-bold text-slate-900 truncate">{product.name}</h4>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-blue-50 text-blue-600 border border-blue-100">
                                                    {product.productType}
                                                </span>
                                                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                                                    {product.marketplace}
                                                </span>
                                            </div>
                                            <a href={product.affiliateLink} target="_blank" rel="noopener noreferrer" className="text-xs text-slate-400 hover:text-blue-500 mt-1 block truncate">
                                                {product.affiliateLink}
                                            </a>
                                        </div>
                                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
                                            <button
                                                onClick={() => handleEdit(product)}
                                                className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                            >
                                                <Edit2 size={18} />
                                            </button>
                                            <button
                                                onClick={() => deleteProduct(product.id)}
                                                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LinksManager;
