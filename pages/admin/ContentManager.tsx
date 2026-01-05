import React, { useState } from 'react';
import { useStore } from '../../context/Store';
import { generateBlogSeoData } from '../../services/geminiService';
import { BlogPost, Solution, SolutionType } from '../../types';
import { Plus, Trash2, Edit2, Wand2, Loader2, Save, X, ArrowUp, ArrowDown, Upload } from 'lucide-react';
import { supabase } from '../../services/supabase';

const ContentManager: React.FC<{ type: 'solutions' | 'blog' }> = ({ type }) => {
    const {
        solutions, posts,
        addPost, updatePost, deletePost,
        addSolution, updateSolution, deleteSolution, updateSolutionOrder
    } = useStore();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);

    // States for forms
    const [postForm, setPostForm] = useState<Partial<BlogPost>>({ title: '', content: '', status: 'Rascunho' });
    const [solForm, setSolForm] = useState<Partial<Solution>>({
        name: '',
        description: '',
        type: SolutionType.SYSTEM,
        category: '',
        imageUrl: '',
        targetAudience: '',
        link: '',
        buttonText: '',
        features: []
    });

    // Helper for Solutions features (array <-> textarea)
    const [featuresText, setFeaturesText] = useState('');

    const handleOpenModal = (item?: BlogPost | Solution) => {
        if (item) {
            setEditingId(item.id);
            if (type === 'blog') {
                setPostForm(item as BlogPost);
            } else {
                const sol = item as Solution;
                setSolForm(sol);
                setFeaturesText(sol.features.join('\n'));
            }
        } else {
            setEditingId(null);
            // Reset forms
            if (type === 'blog') {
                setPostForm({ title: '', content: '', status: 'Rascunho', tags: [] });
            } else {
                setSolForm({
                    name: '', description: '', type: SolutionType.SYSTEM, category: 'Geral',
                    imageUrl: 'https://picsum.photos/800/600', targetAudience: 'Empresas',
                    link: '', buttonText: 'Saiba Mais', features: []
                });
                setFeaturesText('');
            }
        }
        setIsModalOpen(true);
    };

    const handleSEO = async () => {
        if (!postForm.title || !postForm.content) return;
        setIsGenerating(true);
        try {
            const seo = await generateBlogSeoData(postForm.title, postForm.content);
            setPostForm(prev => ({ ...prev, tags: seo.tags })); // Auto-fill tags
            alert(`Sugestão de Tags geradas: ${seo.tags.join(', ')}`);
        } catch (e) {
            alert("Erro ao gerar SEO.");
        } finally {
            setIsGenerating(false);
        }
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsUploading(true);
        try {
            const fileExt = file.name.split('.').pop();
            const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
            const filePath = `${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('solutions')
                .upload(filePath, file);

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from('solutions')
                .getPublicUrl(filePath);

            setSolForm(prev => ({ ...prev, imageUrl: publicUrl }));
        } catch (error) {
            console.error('Error uploading image:', error);
            alert('Erro ao enviar imagem. Tente novamente.');
        } finally {
            setIsUploading(false);
        }
    };

    const handleSave = () => {
        if (type === 'blog') {
            const newPost: BlogPost = {
                id: editingId || crypto.randomUUID(),
                title: postForm.title || 'Sem Título',
                slug: (postForm.title || '').toLowerCase().replace(/\s+/g, '-'),
                excerpt: (postForm.content || '').substring(0, 100) + '...',
                content: postForm.content || '',
                coverImage: postForm.coverImage || `https://picsum.photos/800/600?random=${Math.random()}`,
                date: postForm.date || new Date().toLocaleDateString('pt-BR'),
                tags: postForm.tags || ['Geral'],
                status: postForm.status as 'Rascunho' | 'Publicado',
                views: postForm.views || 0,
                clicks: postForm.clicks || 0
            };

            if (editingId) updatePost(newPost);
            else addPost(newPost);

        } else {
            const featuresArray = featuresText.split('\n').filter(line => line.trim() !== '');

            const newSolution: Solution = {
                id: editingId || crypto.randomUUID(),
                name: solForm.name || 'Nova Solução',
                category: solForm.category || 'Geral',
                type: solForm.type as SolutionType,
                targetAudience: solForm.targetAudience || 'Empresas',
                description: solForm.description || '',
                features: featuresArray,
                imageUrl: solForm.imageUrl || `https://picsum.photos/800/600?random=${Math.random()}`,
                slug: (solForm.name || '').toLowerCase().replace(/\s+/g, '-'),
                link: solForm.link || '',
                buttonText: solForm.buttonText || 'Saiba Mais',
                sortOrder: solForm.sortOrder || 0
            };

            if (editingId) updateSolution(newSolution);
            else addSolution(newSolution);
        }
        setIsModalOpen(false);
    };

    const handleMove = async (index: number, direction: 'up' | 'down') => {
        const targetIndex = direction === 'up' ? index - 1 : index + 1;
        if (targetIndex < 0 || targetIndex >= solutions.length) return;

        const current = solutions[index];
        const target = solutions[targetIndex];

        await updateSolutionOrder(current.id, current.sortOrder, target.id, target.sortOrder);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-slate-800 capitalize">
                    Gerenciamento de {type === 'blog' ? 'Blog' : 'Soluções'}
                </h1>
                <button
                    onClick={() => handleOpenModal()}
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex items-center shadow-sm"
                >
                    <Plus size={18} className="mr-2" /> Adicionar Novo
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-200">
                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                                {type === 'blog' ? 'Título' : 'Nome da Solução'}
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                                {type === 'blog' ? 'Status' : 'Tipo / Categoria'}
                            </th>
                            <th className="px-6 py-3 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Ações</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                        {type === 'blog' ? posts.map(item => (
                            <tr key={item.id} className="hover:bg-slate-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{item.title}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${item.status === 'Publicado' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                        {item.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium flex justify-end gap-2">
                                    <button onClick={() => handleOpenModal(item)} className="text-blue-600 hover:bg-blue-50 p-2 rounded"><Edit2 size={18} /></button>
                                    <button onClick={() => deletePost(item.id)} className="text-red-600 hover:bg-red-50 p-2 rounded"><Trash2 size={18} /></button>
                                </td>
                            </tr>
                        )) : solutions.map((item, index) => (
                            <tr key={item.id} className="hover:bg-slate-50">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <img src={item.imageUrl} alt="" className="h-8 w-8 rounded object-cover mr-3 bg-slate-100" />
                                        <div className="text-sm font-medium text-slate-900">{item.name}</div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                    <div className="font-medium text-slate-900">{item.type}</div>
                                    <div className="text-xs text-slate-400">{item.category}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium flex justify-end gap-1">
                                    <div className="flex border-r border-slate-200 pr-2 mr-1">
                                        <button
                                            onClick={() => handleMove(index, 'up')}
                                            disabled={index === 0}
                                            className="text-slate-400 hover:text-blue-600 disabled:opacity-30 p-1"
                                            title="Mover para cima"
                                        >
                                            <ArrowUp size={16} />
                                        </button>
                                        <button
                                            onClick={() => handleMove(index, 'down')}
                                            disabled={index === solutions.length - 1}
                                            className="text-slate-400 hover:text-blue-600 disabled:opacity-30 p-1"
                                            title="Mover para baixo"
                                        >
                                            <ArrowDown size={16} />
                                        </button>
                                    </div>
                                    <button onClick={() => handleOpenModal(item)} className="text-blue-600 hover:bg-blue-50 p-2 rounded" title="Editar"><Edit2 size={18} /></button>
                                    <button onClick={() => deleteSolution(item.id)} className="text-red-600 hover:bg-red-50 p-2 rounded" title="Excluir"><Trash2 size={18} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal Full Screen / Large */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                    <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center sticky top-0 bg-white z-10">
                            <h2 className="text-xl font-bold text-slate-800">
                                {editingId ? 'Editar' : 'Criar'} {type === 'blog' ? 'Post' : 'Solução'}
                            </h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="p-6 space-y-6">
                            {type === 'blog' ? (
                                <>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-1">Título</label>
                                        <input
                                            className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                                            value={postForm.title}
                                            onChange={e => setPostForm({ ...postForm, title: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-1">Imagem de Capa (URL)</label>
                                        <input
                                            className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                                            value={postForm.coverImage}
                                            onChange={e => setPostForm({ ...postForm, coverImage: e.target.value })}
                                            placeholder="https://..."
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-1">Conteúdo (HTML)</label>
                                        <textarea
                                            className="w-full border border-slate-300 rounded-lg p-2.5 h-48 focus:ring-2 focus:ring-blue-500 outline-none font-mono text-sm"
                                            value={postForm.content}
                                            onChange={e => setPostForm({ ...postForm, content: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-1">Status</label>
                                        <select
                                            className="w-full border border-slate-300 rounded-lg p-2.5"
                                            value={postForm.status}
                                            onChange={e => setPostForm({ ...postForm, status: e.target.value as any })}
                                        >
                                            <option value="Rascunho">Rascunho</option>
                                            <option value="Publicado">Publicado</option>
                                        </select>
                                    </div>
                                    <div className="flex justify-between items-center bg-blue-50 p-3 rounded-lg border border-blue-100">
                                        <span className="text-sm text-blue-800 font-medium">IA: Gerar Tags SEO automaticamente</span>
                                        <button onClick={handleSEO} disabled={isGenerating} className="text-xs bg-blue-200 text-blue-800 px-3 py-1.5 rounded hover:bg-blue-300 flex items-center font-bold">
                                            {isGenerating ? <Loader2 size={14} className="animate-spin mr-1" /> : <Wand2 size={14} className="mr-1" />}
                                            Gerar
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-bold text-slate-700 mb-1">Nome da Solução</label>
                                        <input
                                            className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                                            value={solForm.name}
                                            onChange={e => setSolForm({ ...solForm, name: e.target.value })}
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-1">Menu (Tipo Principal)</label>
                                        <select
                                            className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                                            value={solForm.type}
                                            onChange={e => setSolForm({ ...solForm, type: e.target.value as SolutionType })}
                                        >
                                            {Object.values(SolutionType).map(t => <option key={t} value={t}>{t}</option>)}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-1">Categoria (Sub-título)</label>
                                        <input
                                            className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                                            value={solForm.category}
                                            placeholder="Ex: Residencial, CRM, Chatbot"
                                            onChange={e => setSolForm({ ...solForm, category: e.target.value })}
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-bold text-slate-700 mb-1">Imagem da Solução</label>
                                        <div className="flex gap-4 items-start">
                                            <div className="relative group w-32 h-32 border-2 border-dashed border-slate-300 rounded-xl overflow-hidden flex items-center justify-center bg-slate-50 hover:border-blue-400 transition-colors">
                                                {solForm.imageUrl ? (
                                                    <img src={solForm.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                                                ) : (
                                                    <Upload className="text-slate-400 group-hover:text-blue-500 transition-colors" size={32} />
                                                )}
                                                {isUploading && (
                                                    <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center">
                                                        <Loader2 size={24} className="animate-spin text-blue-600" />
                                                    </div>
                                                )}
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                                    onChange={handleImageUpload}
                                                    disabled={isUploading}
                                                />
                                            </div>
                                            <div className="flex-1 space-y-2">
                                                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">URL da Imagem</p>
                                                <input
                                                    className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                                                    value={solForm.imageUrl}
                                                    placeholder="https://..."
                                                    onChange={e => setSolForm({ ...solForm, imageUrl: e.target.value })}
                                                />
                                                <p className="text-[10px] text-slate-400">Clique no quadrado para enviar um arquivo ou cole um link acima.</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-bold text-slate-700 mb-1">Mini Descrição</label>
                                        <textarea
                                            className="w-full border border-slate-300 rounded-lg p-2.5 h-24 focus:ring-2 focus:ring-blue-500 outline-none"
                                            value={solForm.description}
                                            onChange={e => setSolForm({ ...solForm, description: e.target.value })}
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-bold text-slate-700 mb-1">Principais Funcionalidades (Uma por linha)</label>
                                        <textarea
                                            className="w-full border border-slate-300 rounded-lg p-2.5 h-32 focus:ring-2 focus:ring-blue-500 outline-none font-mono text-sm"
                                            value={featuresText}
                                            placeholder="Controle de Voz&#10;Acesso Remoto&#10;Relatórios"
                                            onChange={e => setFeaturesText(e.target.value)}
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-1">Texto do Botão</label>
                                        <input
                                            className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                                            value={solForm.buttonText}
                                            placeholder="Ex: Saiba Mais, Orçamento"
                                            onChange={e => setSolForm({ ...solForm, buttonText: e.target.value })}
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-1">Link do Botão (Opcional)</label>
                                        <input
                                            className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                                            value={solForm.link}
                                            placeholder="/rota-interna ou https://..."
                                            onChange={e => setSolForm({ ...solForm, link: e.target.value })}
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-bold text-slate-700 mb-1">Texto da Tag de Público-Alvo</label>
                                        <input
                                            className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                                            value={solForm.targetAudience}
                                            placeholder="Ex: Residências e Empresas"
                                            onChange={e => setSolForm({ ...solForm, targetAudience: e.target.value })}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-slate-50 sticky bottom-0">
                            <button onClick={() => setIsModalOpen(false)} className="px-6 py-2.5 text-slate-600 font-bold hover:bg-slate-200 rounded-lg transition-colors">Cancelar</button>
                            <button onClick={handleSave} className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 shadow-md flex items-center gap-2">
                                <Save size={18} /> Salvar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ContentManager;