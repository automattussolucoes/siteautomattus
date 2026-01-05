
import React, { useState, useEffect, useMemo } from 'react';
import { useStore } from '../../context/Store';
import { getGrowthStrategy, optimizePostMetadata, generateComparisonPost } from '../../services/geminiService';
import { ContentStrategyItem, OptimizationSuggestion, BlogPost, Product } from '../../types';
// Fixed: Added missing Package and Wand2 icons to the import statement
import { BrainCircuit, TrendingUp, Search, PenTool, CheckCircle, XCircle, Loader2, ArrowRight, Sparkles, FileText, Eye, Package, Wand2 } from 'lucide-react';

const PerformanceAI: React.FC = () => {
  const { products, posts, updatePost, addPost } = useStore();
  const [activeTab, setActiveTab] = useState<'writer' | 'strategy' | 'optimization'>('writer');
  
  // Writer State
  const [generatingForType, setGeneratingForType] = useState<string | null>(null);
  const [draftPost, setDraftPost] = useState<{ post: Partial<BlogPost>, productIds: string[] } | null>(null);

  // Strategy/Optimization State
  const [opportunities, setOpportunities] = useState<ContentStrategyItem[]>([]);
  const [loadingStrategy, setLoadingStrategy] = useState(false);
  const [optimizationQueue, setOptimizationQueue] = useState<OptimizationSuggestion[]>([]);
  const [analyzingPostId, setAnalyzingPostId] = useState<string | null>(null);

  // Logic to group products by type and find comparison opportunities (>= 3)
  const comparisonOpportunities = useMemo(() => {
    const groups: Record<string, Product[]> = {};
    products.forEach(p => {
      if (!groups[p.productType]) groups[p.productType] = [];
      groups[p.productType].push(p);
    });
    return Object.entries(groups).filter(([_, items]) => items.length >= 3);
  }, [products]);

  const handleGenerateComparison = async (type: string, groupProducts: Product[]) => {
    setGeneratingForType(type);
    try {
      const data = await generateComparisonPost(groupProducts);
      setDraftPost({
        post: {
          title: data.title,
          excerpt: data.excerpt,
          content: data.content,
          tags: data.tags,
          status: 'Rascunho',
          coverImage: groupProducts[0].imageUrl,
          date: new Date().toLocaleDateString('pt-BR'),
        },
        productIds: groupProducts.map(p => p.id)
      });
    } catch (e) {
      alert("Erro ao gerar conteúdo. Verifique sua chave de API.");
    } finally {
      setGeneratingForType(null);
    }
  };

  const publishDraft = () => {
    if (!draftPost) return;
    const newPost: BlogPost = {
      ...draftPost.post as BlogPost,
      id: crypto.randomUUID(),
      slug: (draftPost.post.title || '').toLowerCase().replace(/\s+/g, '-'),
      linkedProductIds: draftPost.productIds,
      status: 'Publicado',
      views: 0,
      clicks: 0,
      ctr: 0,
      performanceScore: 'Alta'
    };
    addPost(newPost);
    setDraftPost(null);
    alert("Post publicado com sucesso!");
  };

  const handleGenerateStrategy = async () => {
    setLoadingStrategy(true);
    const results = await getGrowthStrategy(products, posts);
    setOpportunities(results);
    setLoadingStrategy(false);
  };

  const handleAnalyzePost = async (post: BlogPost) => {
    setAnalyzingPostId(post.id);
    const suggestion = await optimizePostMetadata(post);
    if (suggestion) setOptimizationQueue(prev => [...prev, suggestion]);
    setAnalyzingPostId(null);
  };

  const applyOptimization = (suggestion: OptimizationSuggestion) => {
    const post = posts.find(p => p.id === suggestion.postId);
    if (post) {
      updatePost({ ...post, title: suggestion.suggestedTitle, lastOptimized: new Date().toLocaleDateString('pt-BR') });
      setOptimizationQueue(prev => prev.filter(s => s.postId !== suggestion.postId));
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <BrainCircuit className="text-blue-600" /> IA de Performance
          </h1>
          <p className="text-slate-500">Gerador Automático e Otimizador de Conteúdo.</p>
        </div>
        <div className="flex bg-white rounded-lg p-1 shadow-sm border border-slate-200">
          <button
            onClick={() => setActiveTab('writer')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'writer' ? 'bg-blue-100 text-blue-700' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Auto-Writer Comparativo
          </button>
          <button
            onClick={() => setActiveTab('strategy')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'strategy' ? 'bg-blue-100 text-blue-700' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Estratégia
          </button>
          <button
            onClick={() => setActiveTab('optimization')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'optimization' ? 'bg-blue-100 text-blue-700' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Otimização
          </button>
        </div>
      </div>

      {activeTab === 'writer' && (
        <div className="grid gap-6">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
                <Sparkles /> Redator Automático IA
              </h2>
              <p className="text-blue-100 max-w-xl">
                Detectamos automaticamente quando você tem produtos suficientes de um mesmo tipo para criar um comparativo de alta performance.
              </p>
            </div>
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <FileText size={160} />
            </div>
          </div>

          <div className="grid gap-4">
            <h3 className="text-lg font-bold text-slate-800">Oportunidades de Comparativos</h3>
            {comparisonOpportunities.length === 0 ? (
              <div className="bg-white p-12 rounded-xl border-2 border-dashed border-slate-200 text-center text-slate-500">
                <Package className="mx-auto mb-4 opacity-20" size={48} />
                <p>Cadastre pelo menos 3 produtos do mesmo tipo para habilitar a escrita automática.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {comparisonOpportunities.map(([type, group]) => (
                  <div key={type} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:border-blue-400 transition-colors group">
                    <div className="flex justify-between items-start mb-4">
                      <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded">{group.length} Produtos</span>
                      <CheckCircle className="text-green-500 opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mb-1">{type}</h4>
                    <p className="text-sm text-slate-500 mb-6">Pronto para gerar um comparativo técnico.</p>
                    <button 
                      onClick={() => handleGenerateComparison(type, group)}
                      disabled={generatingForType === type}
                      className="w-full flex justify-center items-center gap-2 bg-slate-900 text-white py-2.5 rounded-lg font-medium hover:bg-slate-800 disabled:opacity-50"
                    >
                      {generatingForType === type ? <Loader2 className="animate-spin" size={18} /> : <Wand2 size={18} />}
                      {generatingForType === type ? 'Escrevendo Artigo...' : 'Gerar Post Comparativo'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Draft Preview Modal/Section */}
          {draftPost && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
              <div className="bg-white rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
                <div className="p-6 border-b flex justify-between items-center bg-slate-50">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-600 rounded-lg text-white">
                        <FileText size={24}/>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900">Pré-visualização do Post Gerado</h2>
                  </div>
                  <button onClick={() => setDraftPost(null)} className="text-slate-400 hover:text-slate-600">
                    <XCircle size={28} />
                  </button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-8 bg-white">
                   <div className="max-w-3xl mx-auto space-y-6">
                      <h1 className="text-4xl font-extrabold text-slate-900 leading-tight">{draftPost.post.title}</h1>
                      <div className="flex gap-2">
                        {draftPost.post.tags?.map(t => <span key={t} className="text-xs font-bold px-2 py-1 bg-slate-100 rounded">#{t}</span>)}
                      </div>
                      <div className="prose prose-blue max-w-none text-slate-700" dangerouslySetInnerHTML={{ __html: draftPost.post.content || '' }} />
                      
                      <div className="mt-12 p-6 bg-blue-50 rounded-xl border border-blue-100">
                         <h3 className="font-bold text-blue-900 mb-4 flex items-center gap-2"><Eye size={18}/> Este post incluirá cards para:</h3>
                         <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {products.filter(p => draftPost.productIds.includes(p.id)).map(p => (
                                <div key={p.id} className="bg-white p-3 rounded-lg shadow-sm border border-blue-200">
                                   <img src={p.imageUrl} className="h-20 w-full object-cover rounded mb-2" />
                                   <p className="text-xs font-bold text-slate-800 line-clamp-1">{p.name}</p>
                                </div>
                            ))}
                         </div>
                      </div>
                   </div>
                </div>

                <div className="p-6 border-t bg-slate-50 flex justify-end gap-4">
                  <button 
                    onClick={() => setDraftPost(null)}
                    className="px-6 py-2.5 text-slate-600 font-bold hover:bg-slate-200 rounded-xl transition-colors"
                  >
                    Descartar
                  </button>
                  <button 
                    onClick={publishDraft}
                    className="px-8 py-2.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 flex items-center gap-2"
                  >
                    <CheckCircle size={20}/> Confirmar e Publicar Agora
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Legacy Tabs Redundant Logic for brevety */}
      {activeTab === 'strategy' && (
        <div className="grid gap-6">
             <div className="bg-white p-8 rounded-xl border border-slate-200">
                <h2 className="text-xl font-bold mb-4">Oportunidades de Growth</h2>
                <button onClick={handleGenerateStrategy} disabled={loadingStrategy} className="bg-blue-600 text-white px-6 py-2 rounded-lg flex items-center gap-2">
                    {loadingStrategy ? <Loader2 className="animate-spin" /> : <Search size={20}/>}
                    Analisar Mercado
                </button>
                <div className="mt-8 grid md:grid-cols-3 gap-4">
                    {opportunities.map((opp, i) => (
                        <div key={i} className="p-4 border rounded-lg bg-slate-50">
                            <h4 className="font-bold">{opp.productName}</h4>
                            <p className="text-sm text-slate-500 mt-2">{opp.reasoning}</p>
                        </div>
                    ))}
                </div>
             </div>
        </div>
      )}

      {activeTab === 'optimization' && (
        <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Post</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Ações</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                        {posts.map(post => (
                            <tr key={post.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{post.title}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button onClick={() => handleAnalyzePost(post)} className="text-blue-600 hover:text-blue-900 flex items-center gap-1 ml-auto">
                                        <TrendingUp size={16}/> Otimizar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
      )}
    </div>
  );
};

export default PerformanceAI;
