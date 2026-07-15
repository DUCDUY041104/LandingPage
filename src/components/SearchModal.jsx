import React, { useState, useEffect, useRef } from 'react';
import { PRODUCTS, store } from '../data/products';
import { Search, X, Star, ArrowRight, Zap, ShieldCheck } from 'lucide-react';

export default function SearchModal({ isOpen, onClose, onSelectProduct }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const suggestions = ['DiBao Vespa Pansy', 'LTB Xmen', 'Xe điện i10 Plus', 'Xe điện Vespa', 'Xe điện học sinh', 'Bảo dưỡng miễn phí', 'Sửa chữa tận nơi'];

  const results = query.trim() === '' 
    ? [] 
    : PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) || 
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        (p.brand && p.brand.toLowerCase().includes(query.toLowerCase())) ||
        p.description.toLowerCase().includes(query.toLowerCase()) ||
        p.specs.some(s => s.toLowerCase().includes(query.toLowerCase())) ||
        (p.tag && p.tag.toLowerCase().includes(query.toLowerCase()))
      );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 md:p-10 select-none animate-fade-in flex items-center justify-center">
      {/* Backdrop with Blur */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-[#1f3d47]/80 backdrop-blur-md transition-opacity duration-300"
      />

      {/* Modal Dialog with Promax Glassmorphism */}
      <div className="relative w-full max-w-3xl mx-auto glass-promax rounded-[36px] shadow-2xl border border-white overflow-hidden flex flex-col animate-scale-up z-10">
        
        {/* Search Bar */}
        <div className="p-6 md:p-8 border-b border-[#1f3d47]/15 flex items-center gap-4 bg-white/80 backdrop-blur-md shadow-sm">
          <div className="w-10 h-10 rounded-2xl bg-wander-orange/15 text-wander-orange flex items-center justify-center shrink-0 shadow-inner font-bold">
            <Search size={22} />
          </div>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm kiếm xe điện DiBao, LTB Bike, Vespa, dịch vụ bảo dưỡng..."
            className="w-full bg-transparent font-outfit text-xl md:text-2xl text-wander-dark placeholder:text-wander-text/40 focus:outline-hidden font-bold"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-wander-text/40 hover:text-white hover:bg-wander-orange p-2 rounded-full transition-all cursor-pointer shadow-2xs"
              title="Xóa tìm kiếm"
            >
              <X size={20} />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-full bg-[#1f3d47]/10 hover:bg-[#1f3d47]/20 text-wander-dark text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ml-1 shadow-2xs"
          >
            Thoát
          </button>
        </div>

        {/* Quick Suggestions */}
        {query.trim() === '' && (
          <div className="p-6 md:p-8 bg-white/40">
            <span className="text-xs font-bold uppercase tracking-widest text-wander-dark block mb-3 font-inter flex items-center gap-1.5">
              <Zap size={16} className="text-wander-orange fill-wander-orange animate-pulse" /> Từ Khóa & Mẫu Xe Phổ Biến Tại {store.name}
            </span>
            <div className="flex flex-wrap gap-2.5">
              {suggestions.map((tag, idx) => (
                <button
                  key={idx}
                  onClick={() => setQuery(tag)}
                  className="px-5 py-2 rounded-full bg-white text-wander-dark hover:btn-depth-orange hover:text-white transition-all duration-300 text-sm font-bold shadow-xs hover:scale-105 cursor-pointer border border-white"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search Results */}
        <div className="max-h-[55vh] overflow-y-auto p-6 md:p-8 space-y-3.5">
          {query.trim() !== '' && results.length === 0 ? (
            <div className="text-center py-14">
              <p className="text-xl font-outfit font-bold text-wander-dark mb-2">Không tìm thấy mẫu xe hay dịch vụ nào khớp với "{query}".</p>
              <p className="text-sm font-inter text-wander-text/70 font-medium">Hãy thử tìm kiếm từ khóa chung như "DiBao", "LTB", "Vespa", "Xmen" hoặc liên hệ hotline <strong>{store.phone}</strong>.</p>
            </div>
          ) : (
            results.map((product) => (
              <div
                key={product.id}
                onClick={() => {
                  onSelectProduct(product);
                  onClose();
                }}
                className="group depth-card bg-white/80 hover:bg-white p-4.5 rounded-3xl border border-white hover:border-wander-orange/50 transition-all duration-300 flex items-center justify-between gap-4 cursor-pointer shadow-sm hover:shadow-lg"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    onError={(e) => { e.target.src = product.fallbackImage || product.thumbnail; }}
                    className="w-18 h-18 rounded-2xl object-cover bg-[#f0ece3] shrink-0 shadow-inner group-hover:scale-105 transition-transform duration-300"
                  />
                  <div>
                    <span className="text-[11px] uppercase tracking-wider font-bold text-wander-orange font-inter block">
                      {product.brand} • {product.category}
                    </span>
                    <h4 className="text-lg font-outfit font-bold text-wander-dark group-hover:text-wander-orange transition-colors">
                      {product.name}
                    </h4>
                    <div className="flex items-center gap-3 text-xs text-wander-text/80 mt-1 font-inter font-medium">
                      <span className="font-bold text-wander-orange text-sm">{product.displayPriceVND || `Liên hệ: ${store.phone}`}</span>
                      <span>•</span>
                      <div className="flex items-center gap-1 bg-[#f3efe8] px-2 py-0.5 rounded-md font-bold text-wander-dark">
                        <Star size={12} className="fill-amber-400 text-amber-400" />
                        <span>{product.rating || 4.9} ({product.reviews || 150} đánh giá)</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="w-11 h-11 rounded-2xl bg-[#f3efe8] group-hover:btn-depth-orange group-hover:text-white text-wander-dark flex items-center justify-center transition-all duration-300 shrink-0 shadow-2xs group-hover:scale-110">
                  <ArrowRight size={20} className="group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-white/90 backdrop-blur-md border-t border-[#1f3d47]/15 text-center text-xs text-wander-text/70 font-inter font-semibold flex items-center justify-center gap-2">
          <ShieldCheck size={14} className="text-emerald-600" />
          <span>Nhấn phím <kbd className="px-2 py-1 rounded-lg bg-[#f3efe8] border border-[#1f3d47]/20 text-wander-dark font-mono font-bold shadow-2xs">ESC</kbd> để đóng tìm kiếm.</span>
        </div>

      </div>
    </div>
  );
}
