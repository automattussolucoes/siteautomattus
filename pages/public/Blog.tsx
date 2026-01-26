import React, { useState } from 'react';
import { useStore } from '../../context/Store';
import { Calendar, User, Tag, ArrowLeft, ShoppingBag, Search, Bookmark } from 'lucide-react';
import { BlogPost } from '../../types';

const Blog: React.FC = () => {
  const { posts, products } = useStore();
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const publishedPosts = posts.filter(p => p.status === 'Publicado' || p.status === 'Published');

  if (selectedPost) {
    const linkedProducts = products.filter(p => selectedPost.linkedProductIds?.includes(p.id));

    return (
      <div className="bg-white min-h-screen">
        {/* Post Hero Section */}
        <section className="relative pt-32 pb-24 overflow-hidden border-b border-slate-50">
          <div className="absolute inset-0 z-0">
            <img src={selectedPost.coverImage} className="w-full h-full object-cover opacity-20 blur-sm" alt="Blurred BG" />
            <div className="absolute inset-0 bg-white/60"></div>
          </div>

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <button
              onClick={() => setSelectedPost(null)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-600 transition-all mb-12"
            >
              <ArrowLeft size={14} /> Voltar ao Feed
            </button>

            <div className="max-w-4xl mx-auto flex flex-col items-center">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-8">
                <Bookmark size={14} className="text-blue-600" />
                <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{selectedPost.tags[0] || 'Inovação'}</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight tracking-tighter mb-10">
                {selectedPost.title}
              </h1>
              <div className="flex flex-wrap items-center justify-center gap-8 py-8 border-y border-slate-50 w-full mb-12">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-900">
                    <User size={18} />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Autor</p>
                    <p className="text-sm font-bold text-slate-900 leading-none">Equipe Automattus</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-900">
                    <Calendar size={18} />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Data</p>
                    <p className="text-sm font-bold text-slate-900 leading-none">{selectedPost.date}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid grid-cols-1 lg:grid-cols-3 gap-20">
          <div className="lg:col-span-2">
            <article className="prose prose-blue prose-lg max-w-none prose-img:rounded-[2.5rem] prose-img:shadow-2xl prose-headings:font-black prose-headings:tracking-tight prose-a:text-blue-600 font-medium text-slate-600 leading-relaxed">
              <div dangerouslySetInnerHTML={{ __html: selectedPost.content }} />
            </article>

            <div className="mt-20 pt-10 border-t border-slate-50">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] block mb-6">Explore o Tema</span>
              <div className="flex flex-wrap gap-3">
                {selectedPost.tags.map(tag => (
                  <span key={tag} className="px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest bg-slate-50 text-slate-500 border border-slate-100">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-12">
            {linkedProducts.length > 0 && (
              <div className="sticky top-32">
                <div className="bg-slate-900 rounded-[3rem] p-10 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl"></div>
                  <div className="relative z-10">
                    <h3 className="font-black text-xl text-white tracking-tight mb-6 flex items-center gap-3">
                      <ShoppingBag size={20} className="text-blue-500" />
                      Review tech
                    </h3>

                    <div className="space-y-6">
                      {linkedProducts.map(prod => (
                        <div key={prod.id} className="bg-white/5 rounded-[2rem] p-6 border border-white/5 hover:bg-white/10 transition-all group">
                          <div className="flex items-center gap-5 mb-6">
                            <img src={prod.imageUrl} alt={prod.name} className="w-16 h-16 object-cover rounded-2xl bg-white shadow-xl group-hover:scale-105 transition-transform" />
                            <div className="flex-1">
                              <h4 className="font-bold text-white text-sm leading-tight mb-2 line-clamp-2 tracking-tight">{prod.name}</h4>
                              <p className="text-blue-400 font-black text-lg tracking-tighter">
                                {prod.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                              </p>
                            </div>
                          </div>
                          <a
                            href={prod.affiliateLink}
                            target="_blank"
                            rel="noreferrer"
                            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest text-center block hover:bg-blue-500 transition-all shadow-xl shadow-blue-900/40"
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
    <div className="bg-white min-h-screen">
      {/* Blog Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden border-b border-slate-50">
        <div className="absolute top-0 left-0 w-full h-full bg-[#f8f9fa] -z-10 opacity-50"></div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/5 -skew-x-12 translate-x-1/4 -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <Bookmark size={14} className="text-blue-600" />
              <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Tech Insights</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.9] tracking-tighter mb-10">
              Automattus <br />
              <span className="text-blue-600">Blog</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-500 font-medium leading-relaxed max-w-2xl mb-0 mx-auto">
              Tendências, tutoriais e o futuro da Automação compilados pela nossa equipe.
            </p>
          </div>
        </div>
      </section>

      <main className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
            {publishedPosts.map((post, index) => (
              <div
                key={post.id}
                className="cursor-pointer group flex flex-col bg-white rounded-[3rem] border border-slate-100 overflow-hidden hover:shadow-2xl transition-all duration-700 animate-[fade-in-up_1s_ease-out_forwards]"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => setSelectedPost(post)}
              >
                <div className="aspect-[16/10] overflow-hidden relative p-4">
                  <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover rounded-[2rem] transition-transform duration-[1.5s] group-hover:scale-110" />
                  <div className="absolute top-8 left-8">
                    <span className="bg-white/90 backdrop-blur px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest text-blue-600 shadow-xl border border-white/20">
                      {post.tags[0] || 'Tech'}
                    </span>
                  </div>
                </div>
                <div className="p-10 flex-1 flex flex-col">
                  <span className="text-[10px] font-black text-slate-400 tracking-[0.2em] mb-4 block">{post.date}</span>
                  <h3 className="text-2xl font-black text-slate-900 leading-tight group-hover:text-blue-600 transition-colors tracking-tight line-clamp-2">{post.title}</h3>
                  <p className="mt-6 text-slate-500 line-clamp-3 text-sm font-medium leading-relaxed italic opacity-80">{post.excerpt}</p>
                  <div className="mt-auto pt-8 border-t border-slate-50 flex items-center justify-between">
                    <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Ler Completo</span>
                    <div className="h-10 w-10 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-900 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner group-hover:rotate-6">
                      <ArrowLeft className="rotate-180" size={20} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {publishedPosts.length === 0 && (
            <div className="text-center py-32 bg-slate-50 rounded-[4rem] border-2 border-dashed border-slate-100">
              <div className="bg-white inline-flex p-12 rounded-[2.5rem] mb-8 text-slate-200">
                <Search size={64} strokeWidth={1.5} />
              </div>
              <h3 className="text-3xl font-black text-slate-900 tracking-tight mb-0">Nenhum artigo</h3>
            </div>
          )}
        </div>
      </main>

      {/* CSS Injections */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes fade-in-up {
            from { opacity: 0; transform: translateY(40px); }
            to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </div>
  );
};

export default Blog;