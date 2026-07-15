import React, { useState, useRef } from 'react';
import { CATEGORIES, PRODUCTS, FEATURES, store } from '../data/products';
import { Star, ShoppingBag, Check, Eye, Zap, BatteryCharging, ShieldCheck, Award, Wrench, Truck, Recycle, Home, Gift, PhoneCall } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function ProductCatalog({ activeCategory, onSelectCategory, onAddToCart }) {
  const [addedIds, setAddedIds] = useState({});
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [activeTabInModal, setActiveTabInModal] = useState('specs'); // 'specs' | 'warranty'

  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const pillarsRef = useRef(null);

  const filteredProducts = activeCategory === 'all' 
    ? PRODUCTS 
    : activeCategory === 'services'
      ? []
      : PRODUCTS.filter(p => p.category === activeCategory || p.brand.toLowerCase().includes(activeCategory.toLowerCase()));

  // Scroll-triggered staggered fade-up animation
  useGSAP(() => {
    if (!gridRef.current) return;
    
    const cards = gridRef.current.querySelectorAll('.product-card-item');
    if (cards.length > 0) {
      gsap.fromTo(cards, 
        { opacity: 0, y: 70, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    }

    if (pillarsRef.current) {
      const pillars = pillarsRef.current.querySelectorAll('.feature-pillar-item');
      gsap.fromTo(pillars,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: pillarsRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    }
  }, { scope: sectionRef, dependencies: [activeCategory] });

  const handleAdd = (product, e) => {
    if (e) e.stopPropagation();
    onAddToCart(product);
    setAddedIds(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds(prev => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  const getIcon = (iconName) => {
    switch(iconName) {
      case 'Wrench': return <Wrench className="w-8 h-8 text-wander-orange animate-bounce" />;
      case 'BatteryCharging': return <BatteryCharging className="w-8 h-8 text-emerald-600" />;
      case 'Truck': return <Truck className="w-8 h-8 text-wander-blue" />;
      case 'Recycle': return <Recycle className="w-8 h-8 text-amber-600" />;
      case 'Home': return <Home className="w-8 h-8 text-emerald-700" />;
      case 'Gift': return <Gift className="w-8 h-8 text-red-500 animate-pulse" />;
      default: return <Check className="w-8 h-8 text-wander-orange" />;
    }
  };

  return (
    <section ref={sectionRef} id="explore-section" className="w-full pt-20 pb-28 px-4 md:px-8 max-w-[1600px] mx-auto select-none relative">
      
      {/* Catalog Header & Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 border-b border-[#1f3d47]/15 pb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-wander-orange font-inter mb-2.5 block flex items-center gap-2">
            <Zap size={16} className="fill-wander-orange animate-pulse" /> Danh Mục Sản Phẩm & 6 Dịch Vụ Hậu Mãi
          </span>
          <h2 className="text-3xl sm:text-5xl font-outfit font-bold text-wander-dark tracking-tight drop-shadow-xs">
            Xe Điện Chính Hãng DiBao & LTB Bike
          </h2>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
          {CATEGORIES.map(cat => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-6 py-3 rounded-full text-sm font-inter font-bold transition-all duration-300 whitespace-nowrap cursor-pointer flex items-center gap-2.5 shadow-xs ${
                  isActive
                    ? 'btn-depth-dark text-white scale-105 ring-2 ring-wander-dark/30'
                    : cat.isService
                      ? 'bg-emerald-600/15 text-emerald-800 hover:bg-emerald-600 hover:text-white font-bold border border-emerald-500/30'
                      : 'bg-white/80 backdrop-blur-md text-wander-text hover:bg-white hover:shadow-md border border-white/60'
                }`}
              >
                <span>{cat.name}</span>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-mono ${isActive ? 'bg-white/20 text-white font-bold' : 'bg-[#1f3d47]/10 text-wander-dark'}`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid */}
      {activeCategory === 'services' ? (
        <div className="text-center py-16 glass-promax rounded-[36px] my-6 border border-white/60 shadow-xl animate-fade-in">
          <h3 className="text-3xl font-outfit font-bold text-wander-dark mb-4">6 Dịch Vụ Hậu Mãi Độc Quyền Tại Xe Điện Thế Quỳnh</h3>
          <p className="text-base font-inter text-wander-text/80 max-w-xl mx-auto mb-8">Cuộn xuống dưới để xem chi tiết từng chính sách bảo dưỡng miễn phí, kiểm tra ắc quy, sửa chữa tận nhà và tặng mũ bảo hiểm.</p>
          <button
            onClick={() => {
              const el = document.getElementById('feature-pillars');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-depth-orange text-white px-8 py-3.5 rounded-full text-sm font-bold cursor-pointer shadow-lg hover:scale-105 transition-transform"
          >
            Xem Chi Tiết Dịch Vụ Bên Dưới ↓
          </button>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-24 glass-promax rounded-[36px] my-10 border border-white/60 shadow-xl animate-fade-in">
          <p className="text-2xl font-outfit font-bold text-wander-dark mb-6">Không tìm thấy mẫu xe nào trong danh mục này.</p>
          <button
            onClick={() => onSelectCategory('all')}
            className="btn-depth-orange text-white px-8 py-3.5 rounded-full text-sm font-bold cursor-pointer shadow-lg hover:scale-105 transition-transform"
          >
            Xem Tất Cả Các Dòng Xe
          </button>
        </div>
      ) : (
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 mb-28">
          {filteredProducts.map(product => {
            const isAdded = addedIds[product.id];
            return (
              <div
                key={product.id}
                onClick={() => { setQuickViewProduct(product); setActiveTabInModal('specs'); }}
                className="product-card-item group depth-card rounded-[36px] overflow-hidden flex flex-col cursor-pointer relative transform-gpu"
              >
                {/* Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-tr from-[#f0ece3] via-white to-[#f0ece3] p-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    onError={(e) => { e.target.src = product.fallbackImage || product.thumbnail; }}
                    className="w-full h-full object-cover rounded-[24px] group-hover:scale-106 transition-transform duration-700 ease-out drop-shadow-md"
                  />
                  {/* Tag Badge */}
                  <span className={`absolute top-6 left-6 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${product.tagColor}`}>
                    {product.tag}
                  </span>

                  {/* Quick View Button on Hover */}
                  <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-2">
                    <span className="px-6 py-3 bg-white/95 backdrop-blur-md text-wander-dark rounded-full text-xs font-bold flex items-center gap-2 shadow-2xl transform translate-y-3 group-hover:translate-y-0 transition-all duration-300 border border-white">
                      <Eye size={16} className="text-wander-orange animate-pulse" /> Xem Thông Số & Bảo Hành
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-7 sm:p-8 flex flex-col flex-1 justify-between bg-white/50">
                  <div>
                    <div className="flex items-center justify-between text-xs text-wander-text/70 mb-3 font-inter">
                      <span className="uppercase tracking-wider font-extrabold text-wander-orange">
                        {product.brand} • {product.category}
                      </span>
                      <div className="flex items-center gap-1.5 bg-amber-400/15 px-2.5 py-1 rounded-full text-wander-dark font-bold">
                        <Star size={14} className="fill-amber-400 text-amber-400" />
                        <span>{product.rating || 4.9}</span>
                        <span className="text-wander-text/60 font-normal">({product.reviews || 150})</span>
                      </div>
                    </div>

                    <h3 className="text-2xl font-outfit font-bold text-wander-dark group-hover:text-wander-orange transition-colors duration-300 mb-3 leading-snug">
                      {product.name}
                    </h3>

                    <p className="text-sm font-inter text-wander-text/80 line-clamp-2 mb-5 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Specs Pills */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {product.specs.map((spec, i) => (
                        <span key={i} className="text-xs bg-white/90 backdrop-blur-xs text-wander-dark px-3 py-1.5 rounded-xl font-semibold border border-[#1f3d47]/10 flex items-center gap-1.5 shadow-2xs">
                          <span className="w-2 h-2 rounded-full bg-wander-orange" />
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Price & Action */}
                  <div className="pt-5 border-t border-[#1f3d47]/15 flex items-center justify-between mt-auto gap-3">
                    <div className="flex flex-col">
                      <span className="text-xs text-wander-text/60 font-bold uppercase">Giá tham khảo:</span>
                      <span className="text-xl sm:text-2xl font-outfit font-bold text-wander-dark">
                        {product.displayPriceVND || `Liên hệ: ${store.phone}`}
                      </span>
                    </div>

                    <button
                      onClick={(e) => handleAdd(product, e)}
                      className={`px-5 py-3 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer shadow-md ${
                        isAdded
                          ? 'bg-emerald-600 text-white shadow-emerald-600/30 scale-95'
                          : 'btn-depth-dark text-white hover:scale-105'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check size={16} />
                          <span>Đã Thêm</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag size={16} />
                          <span>Thêm Giỏ</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Feature Pillars: ALL 6 SERVICES */}
      <div id="feature-pillars" ref={pillarsRef} className="glass-promax rounded-[44px] p-8 sm:p-14 border border-white/80 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-wander-orange/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="text-center max-w-3xl mx-auto mb-14 relative z-10">
          <span className="text-xs font-bold uppercase tracking-widest text-wander-orange font-inter mb-2.5 block">
            {store.name} • Slogan: {store.slogan}
          </span>
          <h3 className="text-3xl sm:text-5xl font-outfit font-bold text-wander-dark drop-shadow-xs">
            6 Dịch Vụ & Hậu Mãi Độc Quyền
          </h3>
          <p className="text-sm sm:text-base font-inter text-wander-text/80 mt-3">
            Chúng tôi cam kết bảo hành chính hãng lên tới 24 tháng, giao xe tận nơi và hỗ trợ cứu hộ sửa chữa tận nhà nhanh chóng tại Nam Định.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {FEATURES.map((feat, idx) => (
            <div key={idx} className="feature-pillar-item bg-white/80 backdrop-blur-md rounded-[32px] p-8 flex flex-col items-start border border-white shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-400 group">
              <div className="w-16 h-16 rounded-2xl bg-[#f3efe8] group-hover:bg-wander-orange/15 flex items-center justify-center shadow-inner mb-6 transition-colors duration-300">
                {getIcon(feat.icon)}
              </div>
              <h4 className="text-2xl font-outfit font-bold text-wander-dark mb-3 group-hover:text-wander-orange transition-colors">
                {feat.title}
              </h4>
              <p className="text-sm font-inter text-wander-text/80 leading-relaxed font-normal">
                {feat.description}
              </p>
              <div className="mt-5 pt-4 border-t border-black/5 w-full flex items-center justify-between text-xs font-bold text-emerald-700">
                <span>✔ Chính hãng {store.name}</span>
                <span className="font-mono text-[10px] bg-emerald-500/10 px-2 py-1 rounded-md">Hotline 24/7</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick View & Warranty Modal */}
      {quickViewProduct && (
        <div 
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 z-50 bg-[#1f3d47]/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="glass-promax rounded-[44px] max-w-5xl w-full overflow-hidden shadow-2xl border border-white flex flex-col md:flex-row relative max-h-[92vh] overflow-y-auto animate-scale-up"
          >
            <div className="md:w-1/2 bg-gradient-to-br from-black/5 to-black/10 relative min-h-[350px] p-6 flex flex-col items-center justify-center">
              <img 
                src={quickViewProduct.image} 
                alt={quickViewProduct.name} 
                onError={(e) => { e.target.src = quickViewProduct.fallbackImage || quickViewProduct.thumbnail; }}
                className="w-full h-full max-h-[420px] object-cover rounded-[32px] shadow-2xl"
              />
              
              <span className={`absolute top-8 left-8 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg ${quickViewProduct.tagColor}`}>
                {quickViewProduct.tag}
              </span>

              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 bg-white/90 backdrop-blur-md p-1.5 rounded-full border border-white shadow-xl">
                <button
                  onClick={() => setActiveTabInModal('specs')}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    activeTabInModal === 'specs' ? 'bg-wander-dark text-white' : 'text-wander-dark hover:bg-black/5'
                  }`}
                >
                  <Zap size={14} className="inline mr-1 text-wander-orange" /> Thông Số Kỹ Thuật
                </button>
                <button
                  onClick={() => setActiveTabInModal('warranty')}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    activeTabInModal === 'warranty' ? 'bg-wander-dark text-white' : 'text-wander-dark hover:bg-black/5'
                  }`}
                >
                  <ShieldCheck size={14} className="inline mr-1 text-emerald-500" /> Chính Sách Bảo Hành
                </button>
              </div>
            </div>

            <div className="md:w-1/2 p-8 md:p-10 flex flex-col justify-between bg-white/70 backdrop-blur-xl">
              <div>
                <div className="flex items-center justify-between text-xs text-wander-text/70 mb-3 font-inter">
                  <span className="uppercase font-bold text-wander-orange tracking-widest text-sm">
                    {quickViewProduct.brand} • {quickViewProduct.category}
                  </span>
                  <div className="flex items-center gap-1 text-wander-dark font-bold bg-amber-400/20 px-3 py-1 rounded-full">
                    <Star size={16} className="fill-amber-400 text-amber-400" />
                    <span>{quickViewProduct.rating || 4.9} ({quickViewProduct.reviews || 150} đánh giá)</span>
                  </div>
                </div>

                <h3 className="text-3xl font-outfit font-bold text-wander-dark mb-4 leading-tight">
                  {quickViewProduct.name}
                </h3>

                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-3xl sm:text-4xl font-outfit font-bold text-wander-dark">
                    {quickViewProduct.displayPriceVND || `Liên hệ giá tốt: ${store.phone}`}
                  </span>
                </div>

                <p className="text-sm text-wander-text/90 leading-relaxed mb-6 font-inter">
                  {quickViewProduct.description}
                </p>

                {activeTabInModal === 'specs' ? (
                  <div className="mb-8 font-inter bg-white/90 p-5 rounded-2xl border border-white shadow-xs animate-fade-in">
                    <span className="text-xs uppercase tracking-wider font-bold text-wander-dark block mb-3 flex items-center gap-2">
                      <Zap size={14} className="text-wander-orange" /> Thông Số Kỹ Thuật Động Cơ & Trang Bị
                    </span>
                    <ul className="grid grid-cols-1 gap-2.5 text-sm text-wander-text/90">
                      {quickViewProduct.specs.map((spec, idx) => (
                        <li key={idx} className="flex items-center gap-2.5 font-medium">
                          <div className="w-2.5 h-2.5 rounded-full bg-wander-orange shadow-sm shrink-0" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="mb-8 font-inter bg-emerald-900/90 text-white p-5 rounded-2xl border border-emerald-500/30 shadow-md animate-fade-in space-y-3">
                    <span className="text-xs uppercase tracking-wider font-bold text-emerald-300 block flex items-center gap-2">
                      <Award size={16} className="text-amber-400" /> Cam Kết Bảo Hành & Dịch Vụ Hậu Mãi
                    </span>
                    <p className="text-xs text-emerald-100 leading-relaxed">
                      Chính sách độc quyền tại {store.name} ({store.address}):
                    </p>
                    <ul className="space-y-2 text-xs text-white">
                      <li className="flex items-center gap-2"><Check size={14} className="text-emerald-400 shrink-0" /> <strong>{store.policy.warranty}</strong></li>
                      <li className="flex items-center gap-2"><Check size={14} className="text-emerald-400 shrink-0" /> <strong>{store.policy.delivery}</strong> cho khách mua xe</li>
                      <li className="flex items-center gap-2"><Check size={14} className="text-emerald-400 shrink-0" /> <strong>{store.policy.support}</strong> khẩn cấp</li>
                    </ul>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#1f3d47]/10">
                <a
                  href={`tel:${store.phone}`}
                  className="flex-1 py-4 btn-depth-orange text-white rounded-full font-bold transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer shadow-lg hover:scale-102"
                >
                  <PhoneCall size={20} className="animate-pulse" />
                  <span>Gọi {store.phone}</span>
                </a>
                <button
                  onClick={() => {
                    handleAdd(quickViewProduct);
                    setQuickViewProduct(null);
                  }}
                  className="flex-1 py-4 btn-depth-dark text-white rounded-full font-bold transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer shadow-lg hover:scale-102"
                >
                  <ShoppingBag size={20} />
                  <span>Thêm Vào Giỏ</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
