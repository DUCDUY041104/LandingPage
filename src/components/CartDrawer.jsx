import React from 'react';
import { X, ShoppingBag, Trash2, ArrowRight, ShieldCheck, Truck, PhoneCall } from 'lucide-react';
import { store } from '../data/products';

export default function CartDrawer({ isOpen, onClose, items, onRemoveItem }) {
  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + (item.priceNum || item.price || 18500000), 0);
  const formattedSubtotal = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(subtotal);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden select-none animate-fade-in">
      {/* Backdrop with Blur */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-[#1f3d47]/80 backdrop-blur-md transition-opacity duration-300"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md glass-promax shadow-2xl flex flex-col justify-between border-l border-white/80 animate-slide-left relative z-10">
          
          {/* Header */}
          <div className="p-6 md:p-8 border-b border-[#1f3d47]/15 flex items-center justify-between bg-white/70 backdrop-blur-md shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-wander-orange/15 text-wander-orange flex items-center justify-center shadow-inner font-bold">
                <ShoppingBag size={20} />
              </div>
              <div>
                <h3 className="text-xl font-outfit font-bold text-wander-dark">Giỏ Xe Điện Của Bạn</h3>
                <span className="text-[11px] text-wander-text/70 block">{store.name} • {store.policy.delivery}</span>
              </div>
              <span className="btn-depth-dark text-white px-3 py-0.5 rounded-full text-xs font-bold font-mono shadow-xs">
                {items.length}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2.5 text-wander-dark hover:text-white rounded-full hover:bg-wander-orange transition-all duration-300 cursor-pointer shadow-2xs"
            >
              <X size={20} />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-5">
            {items.length === 0 ? (
              <div className="text-center py-16 flex flex-col items-center justify-center my-auto">
                <div className="w-20 h-20 rounded-3xl bg-white/80 flex items-center justify-center text-wander-orange mb-5 shadow-inner border border-white">
                  <ShoppingBag size={36} />
                </div>
                <p className="text-xl font-outfit font-bold text-wander-dark mb-2">Giỏ hàng của bạn đang trống</p>
                <p className="text-sm font-inter text-wander-text/80 max-w-xs mb-8 leading-relaxed font-medium">
                  Khám phá ngay bộ sưu tập xe điện DiBao, LTB Bike và Vespa chính hãng tại Xe Điện Thế Quỳnh.
                </p>
                <button
                  onClick={onClose}
                  className="px-8 py-3.5 btn-depth-orange text-white rounded-full text-sm font-bold transition-all duration-300 cursor-pointer shadow-lg hover:scale-105"
                >
                  Khám Phá Các Dòng Xe Ngay
                </button>
              </div>
            ) : (
              items.map((item, index) => (
                <div 
                  key={`${item.id}-${index}`} 
                  className="depth-card rounded-3xl p-4 flex gap-4 bg-white/80 hover:bg-white border border-white shadow-sm transition-all duration-300 group"
                >
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    onError={(e) => { e.target.src = item.fallbackImage || item.thumbnail; }}
                    className="w-22 h-22 object-cover rounded-2xl bg-[#f0ece3] shrink-0 shadow-inner group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="flex flex-col flex-1 justify-between py-0.5">
                    <div className="flex justify-between items-start gap-2">
                      <h4 className="text-base font-outfit font-bold text-wander-dark leading-snug group-hover:text-wander-orange transition-colors">
                        {item.name}
                      </h4>
                      <button
                        onClick={() => onRemoveItem(index)}
                        className="text-wander-text/40 hover:text-red-500 hover:bg-red-50 p-1.5 rounded-lg transition-all cursor-pointer"
                        title="Xóa sản phẩm"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <span className="text-xs uppercase tracking-wider text-wander-text/70 font-inter font-bold">
                      {item.brand || item.category} • {store.policy.warranty}
                    </span>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-sm sm:text-base font-outfit font-bold text-wander-orange">
                        {item.displayPriceVND || (item.price ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price) : `Liên hệ: ${store.phone}`)}
                      </span>
                      <span className="text-xs font-bold bg-[#f3efe8] text-wander-dark px-2.5 py-1 rounded-lg border border-[#1f3d47]/10">
                        SL: 1
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer / Checkout with Promax Depth */}
          {items.length > 0 && (
            <div className="p-6 md:p-8 bg-white/90 backdrop-blur-md border-t border-[#1f3d47]/15 space-y-4 shadow-2xl relative z-20">
              {/* Shipping info banner */}
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-900 text-xs font-bold shadow-2xs">
                <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Truck size={14} />
                </div>
                <span>
                  {store.policy.delivery} &amp; {store.policy.support} cho toàn bộ đơn hàng!
                </span>
              </div>

              <div className="space-y-2.5 pt-2 text-sm font-inter">
                <div className="flex justify-between text-wander-text/80 font-medium">
                  <span>Tạm tính</span>
                  <span className="font-bold text-wander-dark">{formattedSubtotal}</span>
                </div>
                <div className="flex justify-between text-wander-text/80 font-medium">
                  <span>Giao xe tận nơi &amp; cứu hộ</span>
                  <span className="text-emerald-600 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-md">MIỄN PHÍ</span>
                </div>
                <div className="flex justify-between text-lg font-outfit font-bold text-wander-dark pt-3 border-t border-[#1f3d47]/15">
                  <span>Tổng thanh toán</span>
                  <span className="text-2xl text-wander-orange font-outfit font-bold">{formattedSubtotal}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5 mt-2">
                <a
                  href={`tel:${store.phone}`}
                  className="w-full py-4 btn-depth-orange text-white rounded-full font-bold transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer shadow-xl hover:scale-102 group"
                >
                  <PhoneCall size={18} className="animate-pulse" />
                  <span>Gọi Chốt Đơn Gấp: {store.phone}</span>
                </a>

                <button
                  onClick={() => alert(`Cảm ơn bạn đã lựa chọn Xe Điện Thế Quỳnh! Đơn hàng trị giá ${formattedSubtotal} đang được chuẩn bị. Bộ phận chăm sóc khách hàng sẽ liên hệ hotline/Zalo sớm nhất để xác nhận địa chỉ và lịch giao xe tận nơi cho bạn!`)}
                  className="w-full py-3.5 bg-wander-dark text-white rounded-full font-bold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md hover:bg-black"
                >
                  <span>Gửi Yêu Cầu Đặt Xe Online</span>
                  <ArrowRight size={18} />
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-wander-text/70 pt-1 font-semibold">
                <ShieldCheck size={16} className="text-emerald-600 shrink-0" />
                <span>Cam Kết Bảo Hành Chính Hãng 24 Tháng 100%</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
