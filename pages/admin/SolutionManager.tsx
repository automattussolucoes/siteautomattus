import React, { useState } from 'react';
import { useStore } from '../../context/Store';
import { Solution, SolutionType } from '../../types';
import { Plus, Trash2, Edit2, Check, X, Image as ImageIcon, Layout, List, Upload, Loader2 as LoaderIcon } from 'lucide-react';
import { supabase } from '../../services/supabase';

const SolutionManager: React.FC = () => {
    const {
        solutions, addSolution, updateSolution, deleteSolution
    } = useStore();

    const [isEditing, setIsEditing] = useState(false);
    const [currentSolution, setCurrentSolution] = useState<Partial<Solution>>({});
    const [uploading, setUploading] = useState(false);

    // Filter only Automation solutions for this specific request if needed, 
    // but the user said "apenas para o menu Home", implying they might want to manage others too or just focus on this.
    // I'll show all and they can filter by type.
    const [filterType, setFilterType] = useState<SolutionType | 'All'>('All');

    const filteredSolutions = filterType === 'All' ? solutions : solutions.filter(s => s.type === filterType);

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        try {
            const fileExt = file.name.split('.').pop();
            const fileName = `${Math.random()}.${fileExt}`;
            const filePath = `solutions/${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('store-images')
                .upload(filePath, file);

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from('store-images')
                .getPublicUrl(filePath);

            setCurrentSolution({ ...currentSolution, imageUrl: publicUrl });
        } catch (error) {
            console.error('Erro no upload:', error);
            alert('Falha ao subir imagem. Verifique se o bucket "store-images" existe e é público no Supabase.');
        } finally {
            setUploading(false);
        }
    };

    const handleSave = async () => {
        if (currentSolution.id) {
            await updateSolution(currentSolution as Solution);
        } else {
            await addSolution(currentSolution as Omit<Solution, 'id' | 'sortOrder'>);
        }
        setIsEditing(false);
        setCurrentSolution({});
    };

    const openEditor = (solution?: Solution) => {
        setCurrentSolution(solution || {
            name: '',
            category: '',
            type: SolutionType.AUTOMATION,
            targetAudience: '',
            description: '',
            features: [],
            imageUrl: '',
            slug: '',
            buttonText: 'Saiba Mais'
        });
        setIsEditing(true);
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">Gestão de Soluções</h1>
                    <p className="text-slate-500 font-medium mt-1">Configure o conteúdo das Landing Pages de Automação.</p>
                </div>

                <button
                    onClick={() => openEditor()}
                    className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-3 hover:bg-blue-700 transition-all shadow-xl shadow-blue-200"
                >
                    <Plus size={18} /> Nova Solução
                </button>
            </div>

            {isEditing && (
                <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-100 animate-in zoom-in-95 duration-300">
                    <h3 className="text-2xl font-black text-slate-900 mb-10 tracking-tighter uppercase">{currentSolution.id ? 'Editar' : 'Cadastrar'} Solução</h3>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                        <div className="space-y-6">
                            <div>
                                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Nome da Solução</label>
                                <input
                                    type="text"
                                    className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold"
                                    value={currentSolution.name}
                                    onChange={e => setCurrentSolution({ ...currentSolution, name: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Categoria</label>
                                    <input
                                        type="text"
                                        placeholder="Ex: Sala de Cinema"
                                        className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold"
                                        value={currentSolution.category}
                                        onChange={e => setCurrentSolution({ ...currentSolution, category: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Tipo de Página</label>
                                    <select
                                        className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold"
                                        value={currentSolution.type}
                                        onChange={e => setCurrentSolution({ ...currentSolution, type: e.target.value as SolutionType })}
                                    >
                                        {Object.values(SolutionType).map(t => (
                                            <option key={t} value={t}>{t}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Imagem da Solução</label>
                                <div className="space-y-4">
                                    <div className="flex gap-4">
                                        <div className="flex-1">
                                            <input
                                                type="text"
                                                placeholder="URL da Imagem ou use o Upload"
                                                className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold"
                                                value={currentSolution.imageUrl}
                                                onChange={e => setCurrentSolution({ ...currentSolution, imageUrl: e.target.value })}
                                            />
                                        </div>
                                        {currentSolution.imageUrl && (
                                            <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0 border border-slate-100">
                                                <img src={currentSolution.imageUrl} className="w-full h-full object-cover" alt="Preview" />
                                            </div>
                                        )}
                                    </div>

                                    <label className="flex items-center justify-center gap-3 w-full p-4 bg-blue-50 border-2 border-dashed border-blue-200 rounded-2xl cursor-pointer hover:bg-blue-100 transition-all text-blue-600 font-bold text-xs uppercase tracking-widest">
                                        {uploading ? (
                                            <>
                                                <LoaderIcon size={18} className="animate-spin" />
                                                Subindo...
                                            </>
                                        ) : (
                                            <>
                                                <Upload size={18} />
                                                Selecionar Arquivo
                                            </>
                                        )}
                                        <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} disabled={uploading} />
                                    </label>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Descrição Curta</label>
                                <textarea
                                    className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-medium h-24"
                                    value={currentSolution.description}
                                    onChange={e => setCurrentSolution({ ...currentSolution, description: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Destaques (Separados por vírgula)</label>
                                <input
                                    type="text"
                                    placeholder="Recurso 1, Recurso 2, Recurso 3"
                                    className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold"
                                    value={currentSolution.features?.join(', ')}
                                    onChange={e => setCurrentSolution({ ...currentSolution, features: e.target.value.split(',').map(s => s.trim()) })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Texto do Botão</label>
                                    <input
                                        type="text"
                                        className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold"
                                        value={currentSolution.buttonText}
                                        onChange={e => setCurrentSolution({ ...currentSolution, buttonText: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Slug da URL</label>
                                    <input
                                        type="text"
                                        placeholder="ex: cinema-em-casa"
                                        className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold"
                                        value={currentSolution.slug}
                                        onChange={e => setCurrentSolution({ ...currentSolution, slug: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 pt-10 border-t border-slate-50 flex justify-end gap-4">
                        <button onClick={() => setIsEditing(false)} className="px-8 py-4 text-slate-400 font-bold text-xs uppercase tracking-widest hover:text-slate-900 transition-colors">Descartar</button>
                        <button onClick={handleSave} className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-600 transition-all">Salvar Solução</button>
                    </div>
                </div>
            )}

            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-slate-50 bg-slate-50/30 flex items-center justify-between">
                    <h4 className="font-black text-slate-900 uppercase tracking-tighter">Lista de Soluções</h4>
                    <div className="flex gap-2">
                        {['All', ...Object.values(SolutionType)].map(t => (
                            <button
                                key={t}
                                onClick={() => setFilterType(t as any)}
                                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filterType === t ? 'bg-slate-900 text-white shadow-lg' : 'bg-white text-slate-400 hover:text-slate-600 border border-slate-100'}`}
                            >
                                {t === 'All' ? 'Todos' : t}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
                    {filteredSolutions.map(sol => (
                        <div key={sol.id} className="group bg-slate-50 rounded-[2rem] border border-transparent hover:border-slate-200 transition-all p-6">
                            <div className="aspect-video rounded-2xl overflow-hidden mb-6 relative">
                                <img src={sol.imageUrl} className="w-full h-full object-cover" />
                                <div className="absolute top-4 left-4">
                                    <span className="bg-blue-600 text-white text-[8px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest">{sol.type}</span>
                                </div>
                            </div>
                            <h5 className="font-bold text-slate-900 uppercase tracking-tight mb-2">{sol.name}</h5>
                            <p className="text-slate-500 text-xs mb-6 line-clamp-2">{sol.description}</p>
                            <div className="flex items-center justify-between pt-6 border-t border-slate-200/50">
                                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{sol.category}</span>
                                <div className="flex gap-2">
                                    <button onClick={() => openEditor(sol)} className="p-2.5 bg-white text-slate-400 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all border border-slate-100"><Edit2 size={16} /></button>
                                    <button onClick={() => deleteSolution(sol.id)} className="p-2.5 bg-white text-slate-400 rounded-xl hover:bg-red-50 hover:text-red-500 transition-all border border-slate-100"><Trash2 size={16} /></button>
                                </div>
                            </div>
                        </div>
                    ))}
                    {filteredSolutions.length === 0 && (
                        <div className="col-span-full py-20 text-center">
                            <List size={48} className="mx-auto text-slate-100 mb-4" />
                            <p className="text-slate-400 font-medium">Nenhuma solução encontrada neste filtro.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SolutionManager;
