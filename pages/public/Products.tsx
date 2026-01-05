import React, { useState } from 'react';
import { useStore } from '../../context/Store';
import { ShoppingBag, ExternalLink } from 'lucide-react';

const Products: React.FC = () => {
  const { products } = useStore();
  const [filter, setFilter] = useState<string>('Todos');

  const categories = ['Todos', ...Array.from(new Set(products.map(p => p.productType)))];
  const filteredProducts = filter === 'Todos' ? products : products.filter(p => p.productType === filter);

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center text-center mb-10">
            <div>
                <h2 className="text-3xl font-extrabold text-slate-900">Produtos Recomendados</h2>
            </div>
        </div>

        {/* Filter Tags */}
        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all border ${
                filter === cat
                  ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-blue-400 hover:text-blue-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group relative bg-white border border-slate-200 rounded-2xl flex flex-col overflow-hidden hover:shadow-xl transition-all">
              <div className="aspect-w-1 aspect-h-1 bg-slate-200 group-hover:opacity-75 h-56 overflow-hidden relative">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-center object-cover"
                />
                <div className={`absolute top-2 right-2 px-2 py-1 rounded text-[10px] font-bold shadow-sm z-10 ${
                    product.marketplace === 'Amazon' ? 'bg-orange-500 text-white' : 
                    product.marketplace === 'Mercado Livre' ? 'bg-yellow-400 text-white' : 'bg-white/90 text-slate-800'
                }`}>
                    {product.marketplace}
                </div>
              </div>
              <div className="flex-1 p-6 flex flex-col items-center text-center">
                <h3 className="text-base font-bold text-slate-900 leading-snug">
                  <a href={product.affiliateLink} target="_blank" rel="noopener noreferrer">
                    <span aria-hidden="true" className="absolute inset-0" />
                    {product.name}
                  </a>
                </h3>
                <p className="text-xs text-slate-500 mt-2 mb-2 line-clamp-2 leading-relaxed">{product.description}</p>
                
                <div className="mt-auto pt-4 flex flex-col items-center gap-3 w-full border-t border-slate-50">
                  <p className="text-lg font-extrabold text-slate-900">
                    {product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </p>
                  <button className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors z-10 relative flex items-center gap-2 text-sm font-bold shadow-lg shadow-blue-100">
                    <ShoppingBag size={16} /> Comprar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
             <p className="text-slate-500 font-medium">Nenhum produto encontrado nesta categoria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;