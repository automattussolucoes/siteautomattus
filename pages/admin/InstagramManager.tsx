import React, { useState } from 'react';
import { useStore } from '../../context/Store';
import { Instagram, Plus, Trash2, ArrowUp, ArrowDown, ExternalLink, Loader2, Upload } from 'lucide-react';
import { supabase } from '../../services/supabase';

const InstagramManager: React.FC = () => {
    const { instagramPosts, addInstagramPost, deleteInstagramPost, reorderInstagramPosts } = useStore();
    const [isUploading, setIsUploading] = useState(false);
    const [newPost, setNewPost] = useState({ imageUrl: '', instagramLink: '' });

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsUploading(true);
        try {
            const fileExt = file.name.split('.').pop();
            const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
            const filePath = `insta/${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('solutions') // Using same bucket for simplicity
                .upload(filePath, file);

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from('solutions')
                .getPublicUrl(filePath);

            setNewPost(prev => ({ ...prev, imageUrl: publicUrl }));
        } catch (error) {
            console.error('Error uploading image:', error);
            alert('Erro ao enviar imagem.');
        } finally {
            setIsUploading(false);
        }
    };

    const handleAdd = async () => {
        if (!newPost.imageUrl || !newPost.instagramLink) {
            alert('Preencha a imagem e o link do post.');
            return;
        }
        await addInstagramPost(newPost);
        setNewPost({ imageUrl: '', instagramLink: '' });
    };

    const handleMove = (index: number, direction: 'up' | 'down') => {
        const targetIndex = direction === 'up' ? index - 1 : index + 1;
        if (targetIndex < 0 || targetIndex >= instagramPosts.length) return;

        const item1 = instagramPosts[index];
        const item2 = instagramPosts[targetIndex];
        reorderInstagramPosts(item1.id, item1.sortOrder, item2.id, item2.sortOrder);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                        <Instagram className="text-pink-600" /> Galeria Instagram
                    </h1>
                    <p className="text-slate-500 text-sm">Gerencie as fotos que aparecem na página inicial.</p>
                </div>
            </div>

            {/* Add New Section */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Adicionar Novo Post</h3>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <div className="relative group aspect-square w-full max-w-[200px] border-2 border-dashed border-slate-300 rounded-xl overflow-hidden flex items-center justify-center bg-slate-50 hover:border-blue-400 transition-colors">
                            {newPost.imageUrl ? (
                                <img src={newPost.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                            ) : (
                                <Upload className="text-slate-400" size={32} />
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
                        <p className="text-[10px] text-slate-400">Clique para enviar a imagem do post (print ou download).</p>
                    </div>

                    <div className="flex flex-col justify-end space-y-4">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1">Link do Post no Instagram</label>
                            <input
                                className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                                value={newPost.instagramLink}
                                placeholder="https://instagram.com/p/..."
                                onChange={e => setNewPost({ ...newPost, instagramLink: e.target.value })}
                            />
                        </div>
                        <button
                            onClick={handleAdd}
                            className="bg-blue-600 text-white rounded-xl px-6 py-3 font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                            disabled={isUploading}
                        >
                            <Plus size={20} /> Adicionar à Galeria
                        </button>
                    </div>
                </div>
            </div>

            {/* List Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider w-24">Imagem</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Link</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Ações</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {instagramPosts.map((post, index) => (
                            <tr key={post.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="w-12 h-12 rounded-lg bg-slate-200 overflow-hidden">
                                        <img src={post.imageUrl} className="w-full h-full object-cover" alt="" />
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <a href={post.instagramLink} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline flex items-center gap-1">
                                        Post no Instagram <ExternalLink size={12} />
                                    </a>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="inline-flex items-center gap-2">
                                        <button
                                            onClick={() => handleMove(index, 'up')}
                                            disabled={index === 0}
                                            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg disabled:opacity-30 transition-all"
                                        >
                                            <ArrowUp size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleMove(index, 'down')}
                                            disabled={index === instagramPosts.length - 1}
                                            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg disabled:opacity-30 transition-all"
                                        >
                                            <ArrowDown size={18} />
                                        </button>
                                        <button
                                            onClick={() => { if (confirm('Excluir este post da galeria?')) deleteInstagramPost(post.id) }}
                                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default InstagramManager;
