import React, { useState } from 'react';
import { useStore } from '../../context/Store';
import { generateBlogSeoData } from '../../services/geminiService';
import { BlogPost } from '../../types';
import { Plus, Trash2, Edit2, Wand2, Loader2, Save, X } from 'lucide-react';

const BlogManager: React.FC = () => {
    const { posts, addPost, updatePost, deletePost } = useStore();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [postForm, setPostForm] = useState<Partial<BlogPost>>({ title: '', content: '', status: 'Rascunho' });

    const handleOpenModal = (item?: BlogPost) => {
        if (item) {
            setEditingId(item.id);
            setPostForm(item);
        } else {
            setEditingId(null);
            setPostForm({ title: '', content: '', status: 'Rascunho', tags: [] });
        }
        setIsModalOpen(true);
    };

    const handleSEO = async () => {
        if (!postForm.title || !postForm.content) return;
        setIsGenerating(true);
        try {
            const seo = await generateBlogSeoData(postForm.title, postForm.content);
            setPostForm(prev => ({ ...prev, tags: seo.tags }));
            alert(`Sugestão de Tags geradas: ${seo.tags.join(', ')}`);
        } catch (e) {
            alert("Erro ao gerar SEO.");
        } finally {
            setIsGenerating(false);
        }
    };

    const handleSave = () => {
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

        setIsModalOpen(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-slate-800">Gerenciamento de Blog</h1>
                <button
                    onClick={() => handleOpenModal()}
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex items-center shadow-sm"
                >
                    <Plus size={18} className="mr-2" /> Novo Post
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-200">
                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Título</th>
                            <th className="px-6 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Ações</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                        {posts.map(item => (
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
                        ))}
                    </tbody>
                </table>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                    <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center sticky top-0 bg-white z-10">
                            <h2 className="text-xl font-bold text-slate-800">{editingId ? 'Editar' : 'Criar'} Post</h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
                        </div>
                        <div className="p-6 space-y-6">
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
                                    {isGenerating ? <Loader2 size={14} className="animate-spin mr-1" /> : <Wand2 size={14} className="mr-1" />} Gerar
                                </button>
                            </div>
                        </div>
                        <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-slate-50 sticky bottom-0">
                            <button onClick={() => setIsModalOpen(false)} className="px-6 py-2.5 text-slate-600 font-bold hover:bg-slate-200 rounded-lg">Cancelar</button>
                            <button onClick={handleSave} className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 shadow-md flex items-center gap-2"><Save size={18} /> Salvar</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BlogManager;
