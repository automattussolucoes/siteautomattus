import React, { useState } from 'react';
import { useStore } from '../../context/Store';
import { StoreProduct, StoreService } from '../../types';
import { Plus, Trash2, Edit2, Package, Tag, Wrench, Upload, X, Loader2, Check } from 'lucide-react';
import { supabase } from '../../services/supabase';

const StoreManager: React.FC = () => {
    const {
        storeProducts, addStoreProduct, updateStoreProduct, deleteStoreProduct,
        productCategories, addProductCategory, updateProductCategory, deleteProductCategory,
        storeServices, addStoreService, updateStoreService, deleteStoreService
    } = useStore();

    const [isEditing, setIsEditing] = useState(false);
    const [currentProduct, setCurrentProduct] = useState<Partial<StoreProduct>>({});
    const [isEditingService, setIsEditingService] = useState(false);
    const [currentService, setCurrentService] = useState<Partial<StoreService>>({});

    const [newCategoryName, setNewCategoryName] = useState('');
    const [activeTab, setActiveTab] = useState<'products' | 'categories' | 'services'>('products');
    const [uploading, setUploading] = useState(false);
    const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
    const [editedCategoryName, setEditedCategoryName] = useState('');

    const handleSaveProduct = async () => {
        if (currentProduct.id) {
            await updateStoreProduct(currentProduct as StoreProduct);
        } else {
            await addStoreProduct(currentProduct as Omit<StoreProduct, 'id'>);
        }
        setIsEditing(false);
        setCurrentProduct({});
    };

    const handleSaveCategoryEdit = async (id: string) => {
        if (editedCategoryName.trim()) {
            await updateProductCategory({ id, name: editedCategoryName.trim() });
            setEditingCategoryId(null);
            setEditedCategoryName('');
        }
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        try {
            const fileExt = file.name.split('.').pop();
            const fileName = `${Math.random()}.${fileExt}`;
            const filePath = `products/${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('store-images')
                .upload(filePath, file);

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from('store-images')
                .getPublicUrl(filePath);

            setCurrentProduct({ ...currentProduct, imageUrl: publicUrl });
        } catch (error) {
            console.error('Erro no upload:', error);
            alert('Falha ao subir imagem. Verifique se o bucket "store-images" existe e é público no Supabase.');
        } finally {
            setUploading(false);
        }
    };

    const handleSaveService = async () => {
        if (currentService.id) {
            await updateStoreService(currentService as StoreService);
        } else {
            await addStoreService(currentService as Omit<StoreService, 'id'>);
        }
        setIsEditingService(false);
        setCurrentService({});
    };

    const handleAddCategory = async () => {
        if (newCategoryName.trim()) {
            await addProductCategory(newCategoryName.trim());
            setNewCategoryName('');
        }
    };

    const openProductEditor = (product?: StoreProduct) => {
        setCurrentProduct(product || {
            name: '',
            description: '',
            price: 0,
            imageUrl: '',
            category: productCategories[0]?.name || '',
            stock: 0,
            features: [],
            linkedServiceId: ''
        });
        setIsEditing(true);
    };

    const openServiceEditor = (service?: StoreService) => {
        setCurrentService(service || {
            name: '',
            description: '',
            price: 0
        });
        setIsEditingService(true);
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">Gestão da Loja</h1>
                    <p className="text-slate-500 font-medium">Controle produtos, categorias e serviços técnicos.</p>
                </div>

                <div className="flex bg-white p-1 rounded-2xl shadow-sm border border-slate-100">
                    <button
                        onClick={() => setActiveTab('products')}
                        className={`px-6 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${activeTab === 'products' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        Produtos
                    </button>
                    <button
                        onClick={() => setActiveTab('categories')}
                        className={`px-6 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${activeTab === 'categories' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        Categorias
                    </button>
                    <button
                        onClick={() => setActiveTab('services')}
                        className={`px-6 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${activeTab === 'services' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        Serviços
                    </button>
                </div>
            </div>

            {/* CONTEÚDO DINÂMICO POR ABA */}
            {activeTab === 'products' && (
                <div className="space-y-6">
                    <div className="flex justify-end">
                        <button
                            onClick={() => openProductEditor()}
                            className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-3 hover:bg-blue-700 transition-all shadow-xl shadow-blue-200"
                        >
                            <Plus size={18} /> Novo Produto
                        </button>
                    </div>

                    {isEditing && (
                        <div className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100 animate-in zoom-in-95 duration-300">
                            <h3 className="text-2xl font-black text-slate-900 mb-10 tracking-tighter uppercase">{currentProduct.id ? 'Editar' : 'Cadastrar'} Produto</h3>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                                <div className="space-y-8">
                                    <div>
                                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Identificação</label>
                                        <input
                                            type="text"
                                            placeholder="Ex: Câmera Inteligente WiFi 4K"
                                            className="w-full p-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-900 placeholder:text-slate-300"
                                            value={currentProduct.name}
                                            onChange={e => setCurrentProduct({ ...currentProduct, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Preço Sugerido</label>
                                            <input
                                                type="number"
                                                className="w-full p-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-900"
                                                value={currentProduct.price}
                                                onChange={e => setCurrentProduct({ ...currentProduct, price: parseFloat(e.target.value) })}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Estoque Inicial</label>
                                            <input
                                                type="number"
                                                className="w-full p-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-900"
                                                value={currentProduct.stock}
                                                onChange={e => setCurrentProduct({ ...currentProduct, stock: parseInt(e.target.value) })}
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Imagem do Produto</label>
                                        <div className="relative group">
                                            {currentProduct.imageUrl ? (
                                                <div className="relative rounded-2xl overflow-hidden aspect-square h-48 bg-slate-50 border border-slate-100 mb-2">
                                                    <img src={currentProduct.imageUrl} className="w-full h-full object-contain" />
                                                    <button
                                                        onClick={() => setCurrentProduct({ ...currentProduct, imageUrl: '' })}
                                                        className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm p-1.5 rounded-lg text-red-500 shadow-sm opacity-0 group-hover:opacity-100 transition-all"
                                                    >
                                                        <X size={16} />
                                                    </button>
                                                </div>
                                            ) : (
                                                <label className="flex flex-col items-center justify-center h-48 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl cursor-pointer hover:bg-slate-100 transition-all">
                                                    {uploading ? (
                                                        <Loader2 size={32} className="text-blue-500 animate-spin" />
                                                    ) : (
                                                        <>
                                                            <Upload size={32} className="text-slate-300 mb-2" />
                                                            <span className="text-xs font-bold text-slate-400 uppercase">Fazer Upload</span>
                                                        </>
                                                    )}
                                                    <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} disabled={uploading} />
                                                </label>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-8">
                                    <div className="grid grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Categoria</label>
                                            <select
                                                className="w-full p-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-900"
                                                value={currentProduct.category}
                                                onChange={e => setCurrentProduct({ ...currentProduct, category: e.target.value })}
                                            >
                                                {productCategories.map(cat => (
                                                    <option key={cat.id} value={cat.name}>{cat.name}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-black text-blue-600 uppercase tracking-widest mb-3">Serviço de Instalação</label>
                                            <select
                                                className="w-full p-5 bg-blue-50/50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-blue-900"
                                                value={currentProduct.linkedServiceId || ''}
                                                onChange={e => setCurrentProduct({ ...currentProduct, linkedServiceId: e.target.value })}
                                            >
                                                <option value="">Nenhum Serviço</option>
                                                {storeServices.map(srv => (
                                                    <option key={srv.id} value={srv.id}>{srv.name} (+ {srv.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })})</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Descrição Técnica</label>
                                        <textarea
                                            className="w-full p-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-medium text-slate-600 h-32"
                                            value={currentProduct.description}
                                            onChange={e => setCurrentProduct({ ...currentProduct, description: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Destaques (Separados por vírgula)</label>
                                        <input
                                            type="text"
                                            className="w-full p-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-medium text-slate-600"
                                            placeholder="Ex: 4K, Wi-Fi, Visão Noturna"
                                            value={currentProduct.features?.join(', ')}
                                            onChange={e => setCurrentProduct({ ...currentProduct, features: e.target.value.split(',').map(s => s.trim()).filter(s => s !== '') })}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 pt-10 border-t border-slate-50 flex justify-end gap-4">
                                <button onClick={() => setIsEditing(false)} className="px-10 py-4 text-slate-400 font-black text-xs uppercase tracking-widest hover:text-slate-900">Descartar</button>
                                <button onClick={handleSaveProduct} className="bg-slate-900 text-white px-12 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-600 transition-all shadow-2xl shadow-slate-200">Salvar Produto</button>
                            </div>
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                        {storeProducts.map(product => (
                            <div key={product.id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
                                <div className="flex gap-6 items-center mb-6">
                                    <div className="w-24 h-24 bg-slate-50 rounded-2xl p-4 flex items-center justify-center relative flex-shrink-0">
                                        <img src={product.imageUrl} alt={product.name} className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform" />
                                        {product.linkedServiceId && (
                                            <div className="absolute -top-2 -right-2 bg-blue-600 text-white p-1.5 rounded-lg shadow-lg">
                                                <Wrench size={12} />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1 overflow-hidden">
                                        <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest block mb-1">{product.category}</span>
                                        <h4 className="font-bold text-slate-900 truncate uppercase tracking-tight">{product.name}</h4>
                                        <p className="text-xl font-black text-slate-900 mt-2">{product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between pt-6 border-t border-slate-50 mt-4">
                                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase">
                                        <Package size={14} className="text-slate-300" /> {product.stock} un.
                                    </div>
                                    <div className="flex gap-2">
                                        <button onClick={() => openProductEditor(product)} className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all"><Edit2 size={16} /></button>
                                        <button onClick={() => deleteStoreProduct(product.id)} className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-red-50 hover:text-red-500 transition-all"><Trash2 size={16} /></button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === 'categories' && (
                <div className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-xl max-w-4xl">
                    <h3 className="text-2xl font-black text-slate-900 mb-8 tracking-tighter uppercase">Categorias Rápidas</h3>
                    <div className="flex gap-4 mb-10">
                        <input
                            type="text"
                            placeholder="Ex: Sensores, Motores, Hubs..."
                            className="flex-1 p-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold"
                            value={newCategoryName}
                            onChange={e => setNewCategoryName(e.target.value)}
                        />
                        <button onClick={handleAddCategory} className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-600 transition-all">Adicionar</button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {productCategories.map(cat => (
                            <div key={cat.id} className="bg-slate-50 p-6 rounded-2xl flex items-center justify-between border border-transparent hover:border-slate-200 transition-all group">
                                {editingCategoryId === cat.id ? (
                                    <div className="flex-1 flex gap-2">
                                        <input
                                            type="text"
                                            className="flex-1 p-2 bg-white border border-blue-200 rounded-lg outline-none font-bold text-sm"
                                            value={editedCategoryName}
                                            onChange={e => setEditedCategoryName(e.target.value)}
                                            autoFocus
                                        />
                                        <button
                                            onClick={() => handleSaveCategoryEdit(cat.id)}
                                            className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors"
                                        >
                                            <Check size={16} />
                                        </button>
                                        <button
                                            onClick={() => setEditingCategoryId(null)}
                                            className="bg-slate-200 text-slate-500 p-2 rounded-lg hover:bg-slate-300 transition-colors"
                                        >
                                            <X size={16} />
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <span className="text-sm font-bold text-slate-700 uppercase tracking-tight">{cat.name}</span>
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all">
                                            <button
                                                onClick={() => {
                                                    setEditingCategoryId(cat.id);
                                                    setEditedCategoryName(cat.name);
                                                }}
                                                className="p-2 text-slate-400 hover:text-blue-600 transition-colors"
                                            >
                                                <Edit2 size={16} />
                                            </button>
                                            <button
                                                onClick={() => deleteProductCategory(cat.id)}
                                                className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === 'services' && (
                <div className="space-y-6">
                    <div className="flex justify-end">
                        <button
                            onClick={() => openServiceEditor()}
                            className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-3 hover:bg-blue-600 transition-all shadow-xl shadow-slate-200"
                        >
                            <Plus size={18} /> Novo Serviço Técnico
                        </button>
                    </div>

                    {isEditingService && (
                        <div className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100 animate-in zoom-in-95 duration-300 max-w-3xl mx-auto">
                            <h3 className="text-2xl font-black text-slate-900 mb-10 tracking-tighter uppercase">{currentService.id ? 'Editar' : 'Cadastrar'} Serviço</h3>
                            <div className="space-y-8">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="col-span-2 md:col-span-1">
                                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Nome do Serviço</label>
                                        <input
                                            type="text"
                                            placeholder="Ex: Instalação de Fechadura"
                                            className="w-full p-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-900"
                                            value={currentService.name}
                                            onChange={e => setCurrentService({ ...currentService, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="col-span-2 md:col-span-1">
                                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Valor Cobrado (R$)</label>
                                        <input
                                            type="number"
                                            className="w-full p-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-900"
                                            value={currentService.price}
                                            onChange={e => setCurrentService({ ...currentService, price: parseFloat(e.target.value) })}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Descrição Resumida</label>
                                    <textarea
                                        className="w-full p-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-medium text-slate-600 h-24"
                                        value={currentService.description}
                                        onChange={e => setCurrentService({ ...currentService, description: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="mt-12 pt-10 border-t border-slate-50 flex justify-end gap-4">
                                <button onClick={() => setIsEditingService(false)} className="px-10 py-4 text-slate-400 font-black text-xs uppercase tracking-widest hover:text-slate-900">Cancelar</button>
                                <button onClick={handleSaveService} className="bg-blue-600 text-white px-12 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-200">Salvar Serviço</button>
                            </div>
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {storeServices.map(service => (
                            <div key={service.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl -mr-12 -mt-12"></div>
                                <div className="bg-blue-50 text-blue-600 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                                    <Wrench size={24} />
                                </div>
                                <h4 className="text-lg font-black text-slate-900 mb-2 uppercase tracking-tight">{service.name}</h4>
                                <p className="text-slate-500 text-sm mb-6 line-clamp-2 font-medium">{service.description}</p>
                                <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-50">
                                    <p className="text-2xl font-black text-slate-900 tracking-tighter">{service.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
                                    <div className="flex gap-2">
                                        <button onClick={() => openServiceEditor(service)} className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all"><Edit2 size={16} /></button>
                                        <button onClick={() => deleteStoreService(service.id)} className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-red-50 hover:text-red-500 transition-all"><Trash2 size={16} /></button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default StoreManager;
