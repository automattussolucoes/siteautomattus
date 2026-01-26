import React, { useState } from 'react';
import { useStore } from '../../context/Store';
import { ShoppingBag, Search } from 'lucide-react';

const Products: React.FC = () => {
  const { products } = useStore();
  const [filter, setFilter] = useState<string>('Todos');

  const categories = ['Todos', ...Array.from(new Set(products.map(p => p.productType)))];
  const filteredProducts = filter === 'Todos' ? products : products.filter(p => p.productType === filter);

  return (
    <div className="bg-white min-h-screen">
      {/* Reduced Hero Section */}
      <section className="relative pt-24 pb-8 overflow-hidden bg-white border-b border-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">
                Indicações <span className="text-blue-600">de Produtos</span>
              </h1>
              <p className="text-sm text-slate-500 font-medium max-w-xl mb-0">
                Produtos selecionados e testados por nossa equipe para o seu projeto.
              </p>
            </div>

            {/* Filter Tags moved to hero for better access */}
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-6 py-2.5 rounded-xl text-[10px] font-black tracking-widest transition-all border ${filter === cat
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xl'
                    : 'bg-white text-slate-500 border-slate-200 hover:border-blue-300 hover:text-blue-600'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <main className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="group relative bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden hover:shadow-2xl transition-all duration-700 flex flex-col animate-[fade-in-up_1s_ease-out_forwards]"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="aspect-square bg-slate-50 overflow-hidden relative p-4">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover rounded-[2rem] transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                  />
                  <div className={`absolute top-6 right-6 px-3 py-1 rounded-full text-[8px] font-black tracking-widest shadow-lg z-10 ${product.marketplace === 'Amazon' ? 'bg-[#ff9900] text-white' :
                    product.marketplace === 'Mercado Livre' ? 'bg-[#fff159] text-slate-900' : 'bg-blue-600 text-white'
                    }`}>
                    {product.marketplace}
                  </div>
                </div>

                <div className="flex-1 p-8 flex flex-col items-center text-center">
                  <span className="text-[8px] font-black text-slate-400 tracking-[0.2em] mb-3 block">{product.productType}</span>
                  <h3 className="text-xl font-black text-slate-900 leading-tight mb-4 group-hover:text-blue-600 transition-colors tracking-tight line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-slate-500 mb-8 line-clamp-3 font-medium leading-relaxed italic opacity-80">{product.description}</p>

                  <div className="mt-auto pt-6 flex flex-col items-center gap-4 w-full border-t border-slate-50">
                    <div className="flex flex-col items-center">
                      <span className="text-[10px] text-slate-400 font-black tracking-widest mb-1">Custo médio</span>
                      <p className="text-2xl font-black text-blue-600 tracking-tighter">
                        {product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                      </p>
                    </div>
                    <a
                      href={product.affiliateLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-slate-900 text-white px-8 py-4 rounded-2xl hover:bg-blue-600 transition-all flex items-center justify-center gap-2 text-[10px] font-black tracking-widest shadow-xl shadow-slate-200"
                    >
                      Ver na Loja <ShoppingBag size={14} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-32 bg-slate-50 rounded-[4rem] border-2 border-dashed border-slate-100 mt-10">
              <div className="bg-white inline-flex p-12 rounded-[2.5rem] mb-8 text-slate-200 shadow-inner">
                <Search size={64} strokeWidth={1.5} />
              </div>
              <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Sem resultados</h3>
              <p className="text-slate-500 font-medium text-lg leading-relaxed mb-0">Nenhum produto encontrado nesta categoria no momento.</p>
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

export default Products;