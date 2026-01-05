import React, { useState } from 'react';
import { useStore } from '../../context/Store';
import { Calendar, User, Tag, ArrowLeft, ShoppingBag } from 'lucide-react';
import { BlogPost } from '../../types';

const Blog: React.FC = () => {
  const { posts, products } = useStore();
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const publishedPosts = posts.filter(p => p.status === 'Publicado' || p.status === 'Published');

  if (selectedPost) {
    const linkedProducts = products.filter(p => selectedPost.linkedProductIds?.includes(p.id));

    return (
      <div className="bg-white min-h-screen pb-20">
        <div className="relative h-96 w-full">
            <img src={selectedPost.coverImage} className="w-full h-full object-cover" alt="Cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
            <div className="absolute bottom-0 left-0 w-full p-8 text-white max-w-5xl mx-auto flex flex-col items-start">
                 <button onClick={() => setSelectedPost(null)} className="flex items-center text-slate-300 hover:text-white mb-6 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full transition-all">
                    <ArrowLeft size={18} className="mr-2" /> Voltar para o Blog
                 </button>
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">{selectedPost.title}</h1>
                <div className="flex items-center gap-6 text-sm text-slate-300">
                    <span className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10"><Calendar size={16}/> {selectedPost.date}</span>
                    <span className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10"><User size={16}/> Equipe Automattus</span>
                </div>
            </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
                <article className="prose prose-blue prose-lg text-slate-700 leading-relaxed">
                    <div dangerouslySetInnerHTML={{ __html: selectedPost.content }} />
                </article>
                
                <div className="mt-12 pt-8 border-t border-slate-100">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Tags do Artigo</h3>
                    <div className="flex flex-wrap gap-2">
                        {selectedPost.tags.map(tag => (
                            <span key={tag} className="inline-flex items-center px-4 py-1.5 rounded-xl text-sm font-semibold bg-slate-50 text-slate-600 border border-slate-200 hover:bg-blue-50 hover:text-blue-600 transition-colors cursor-default">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Sidebar for Affiliates */}
            <aside className="space-y-8">
                {linkedProducts.length > 0 && (
                    <div className="sticky top-28">
                        <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-2xl relative overflow-hidden">
                            <div className="relative z-10">
                                <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                                    <ShoppingBag size={20} className="text-blue-400" />
                                    Produtos Analisados
                                </h3>
                                <p className="text-slate-400 text-sm mb-6">Confira os preços e links oficiais dos produtos citados neste review.</p>
                                
                                <div className="space-y-4">
                                    {linkedProducts.map(prod => (
                                        <div key={prod.id} className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 hover:bg-white/15 transition-all group">
                                            <div className="flex items-center gap-4 mb-4">
                                                <img src={prod.imageUrl} alt={prod.name} className="w-16 h-16 object-cover rounded-xl bg-white shadow-lg" />
                                                <div className="flex-1">
                                                    <h4 className="font-bold text-white text-sm leading-tight mb-1 line-clamp-2">{prod.name}</h4>
                                                    <p className="text-blue-400 font-extrabold text-sm">
                                                        {prod.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                                    </p>
                                                </div>
                                            </div>
                                            <a 
                                                href={prod.affiliateLink} 
                                                target="_blank" 
                                                rel="noreferrer" 
                                                className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold text-sm text-center block hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/40"
                                            >
                                                Ver na {prod.marketplace}
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </aside>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-900">Automattus Blog</h2>
        </div>

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {publishedPosts.map((post) => (
            <div 
              key={post.id} 
              className="cursor-pointer group flex flex-col bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100" 
              onClick={() => setSelectedPost(post)}
            >
              <div className="aspect-w-3 aspect-h-2 overflow-hidden bg-slate-200 h-64 relative">
                 <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                 <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-blue-600 shadow-sm">
                        {post.tags[0] || 'Tech'}
                    </span>
                 </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <p className="text-sm text-slate-400 mb-3 font-medium">{post.date}</p>
                <h3 className="text-2xl font-bold text-slate-900 leading-tight group-hover:text-blue-600 transition-colors">{post.title}</h3>
                <p className="mt-4 text-slate-500 line-clamp-3 text-base leading-relaxed">{post.excerpt}</p>
                <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
                   <span className="text-sm font-extrabold text-blue-600">Ler Artigo Completo</span>
                   <div className="h-8 w-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                       <ArrowLeft className="rotate-180" size={16} />
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;