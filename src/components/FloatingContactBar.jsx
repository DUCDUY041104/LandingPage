import React, { useState } from 'react';
import { PhoneCall, MessageCircle, Calendar, X, Sparkles } from 'lucide-react';
import { store } from '../data/products';

export default function FloatingContactBar({ onOpenCart }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const scrollToBooking = () => {
    const el = document.getElementById('store-manager-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 select-none flex flex-col items-end gap-3 pointer-events-auto">
      
      {/* Expanded Quick Action Popover */}
      {isExpanded && (
        <div className="glass-promax-dark text-white p-5 rounded-3xl shadow-2xl border border-white/20 w-72 sm:w-80 animate-scale-up space-y-3 mb-1">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-white">Hỗ Trợ Nhanh 24/7</span>
            </div>
            <button
              onClick={() => setIsExpanded(false)}
              className="text-white/60 hover:text-white p-1 rounded-full transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          <p className="text-xs text-white/80 leading-relaxed font-inter">
            Xe Điện Thế Quỳnh sẵn sàng tư vấn báo giá tốt nhất và hỗ trợ cứu hộ khẩn cấp!
          </p>

          <div className="space-y-2 pt-1">
            <a
              href={`tel:${store.phone}`}
              className="w-full py-3 px-4 rounded-2xl btn-depth-orange text-white text-xs font-bold flex items-center justify-between shadow-lg hover:scale-102 transition-all"
            >
              <span className="flex items-center gap-2">
                <PhoneCall size={16} className="animate-pulse" />
                <span>Hotline: {store.phone}</span>
              </span>
              <span className="bg-white/20 px-2 py-0.5 rounded-md text-[10px] font-mono">Gọi ngay</span>
            </a>

            {store.social.zalo && (
              <a
                href={store.social.zalo}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 px-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-between shadow-lg hover:scale-102 transition-all font-mono"
              >
                <span className="flex items-center gap-2">
                  <MessageCircle size={16} />
                  <span>Chat Zalo Báo Giá</span>
                </span>
                <span className="bg-white/20 px-2 py-0.5 rounded-md text-[10px]">Nhắn tin</span>
              </a>
            )}

            <button
              onClick={() => {
                setIsExpanded(false);
                scrollToBooking();
              }}
              className="w-full py-3 px-4 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs font-bold flex items-center justify-between shadow-md hover:scale-102 transition-all cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Calendar size={16} className="text-emerald-400" />
                <span>Đăng Ký Lái Thử Miễn Phí</span>
              </span>
              <span className="text-emerald-400 text-xs">→</span>
            </button>
          </div>
        </div>
      )}

      {/* Floating Buttons Group */}
      <div className="flex items-center gap-2.5">
        {/* Hotline Direct Pulse Button */}
        <a
          href={`tel:${store.phone}`}
          className="w-13 h-13 sm:w-14 sm:h-14 rounded-full btn-depth-orange text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300 relative group"
          title="Gọi hotline tư vấn nhanh"
        >
          <PhoneCall size={22} className="animate-pulse" />
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white animate-ping" />
          {/* Tooltip on hover */}
          <span className="absolute right-full mr-3 px-3 py-1.5 rounded-xl bg-wander-dark text-white text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
            Hotline: {store.phone}
          </span>
        </a>

        {/* Zalo Direct Button */}
        {store.social.zalo && (
          <a
            href={store.social.zalo}
            target="_blank"
            rel="noreferrer"
            className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300 relative group"
            title="Chat Zalo hỗ trợ"
          >
            <MessageCircle size={24} />
            <span className="absolute right-full mr-3 px-3 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
              Zalo Báo Giá Nhờ 15s
            </span>
          </a>
        )}

        {/* Expand / Close Assistant Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`w-13 h-13 sm:w-14 sm:h-14 rounded-full border border-white flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300 cursor-pointer ${
            isExpanded ? 'bg-wander-dark text-white ring-4 ring-wander-orange' : 'glass-promax text-wander-dark hover:bg-white'
          }`}
          title="Trợ lý hỗ trợ nhanh"
        >
          {isExpanded ? <X size={22} /> : <Sparkles size={22} className="text-wander-orange animate-spin" style={{ animationDuration: '6s' }} />}
        </button>
      </div>

    </div>
  );
}
