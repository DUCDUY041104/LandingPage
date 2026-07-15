import React, { useState } from 'react';
import { Star, ShieldCheck, Award, CheckCircle, CreditCard, Users, Clock, Sparkles, MessageSquare, ArrowRight, PhoneCall } from 'lucide-react';
import { testimonials, installmentInfo, store } from '../data/products';

export default function TestimonialsSection({ onAddToCart }) {
  const [activeTab, setActiveTab] = useState('reviews'); // 'reviews' | 'installment'

  return (
    <section id="reviews-installment" className="w-full py-24 px-4 md:px-8 max-w-[1600px] mx-auto select-none relative overflow-hidden">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 border-b border-[#1f3d47]/15 pb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-wander-orange font-inter mb-2.5 block flex items-center gap-2">
            <Award size={16} className="text-wander-orange animate-pulse" /> Uy Tín Tạo Thương Hiệu & Chính Sách Tài Chính
          </span>
          <h2 className="text-3xl sm:text-5xl font-outfit font-bold text-wander-dark tracking-tight drop-shadow-xs">
            Khách Hàng & Trả Góp 0%
          </h2>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-3 bg-white/80 p-1.5 rounded-full border border-white shadow-sm">
          <button
            onClick={() => setActiveTab('reviews')}
            className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'reviews'
                ? 'btn-depth-dark text-white shadow-md'
                : 'text-wander-dark hover:bg-white/60'
            }`}
          >
            <MessageSquare size={16} className={activeTab === 'reviews' ? 'text-wander-orange' : 'text-wander-dark/60'} />
            <span>Khách Hàng Đánh Giá ({testimonials.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('installment')}
            className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'installment'
                ? 'btn-depth-orange text-white shadow-md'
                : 'text-wander-dark hover:bg-white/60'
            }`}
          >
            <CreditCard size={16} className={activeTab === 'installment' ? 'text-white' : 'text-wander-orange'} />
            <span>Trả Góp 0% Lãi Suất</span>
          </button>
        </div>
      </div>

      {activeTab === 'reviews' ? (
        <div className="space-y-12 animate-fade-in">
          {/* Trust Stat Bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="glass-promax p-6 rounded-3xl border border-white text-center">
              <span className="text-3xl sm:text-4xl font-outfit font-bold text-wander-dark block mb-1">10.000+</span>
              <span className="text-xs sm:text-sm font-inter text-wander-text/80 font-semibold">Khách hàng tin dùng tại Nam Định</span>
            </div>
            <div className="glass-promax p-6 rounded-3xl border border-white text-center">
              <span className="text-3xl sm:text-4xl font-outfit font-bold text-wander-orange block mb-1 flex items-center justify-center gap-1">
                <span>4.9</span> <Star size={24} className="fill-wander-orange text-wander-orange" />
              </span>
              <span className="text-xs sm:text-sm font-inter text-wander-text/80 font-semibold">Đánh giá trung bình từ người mua</span>
            </div>
            <div className="glass-promax p-6 rounded-3xl border border-white text-center">
              <span className="text-3xl sm:text-4xl font-outfit font-bold text-emerald-700 block mb-1">24 Tháng</span>
              <span className="text-xs sm:text-sm font-inter text-wander-text/80 font-semibold">Bảo hành chính hãng 1 đổi 1</span>
            </div>
            <div className="glass-promax p-6 rounded-3xl border border-white text-center">
              <span className="text-3xl sm:text-4xl font-outfit font-bold text-wander-blue block mb-1">Miễn Phí</span>
              <span className="text-xs sm:text-sm font-inter text-wander-text/80 font-semibold">Giao xe tận nhà & Bảo dưỡng 2 năm</span>
            </div>
          </div>

          {/* Testimonial Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="depth-card bg-white/80 rounded-[36px] p-8 border border-white shadow-md flex flex-col justify-between relative group hover:-translate-y-2 transition-all duration-400"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className="w-13 h-13 rounded-full object-cover border-2 border-wander-orange shadow-sm"
                      />
                      <div>
                        <h4 className="text-base font-outfit font-bold text-wander-dark leading-snug">{t.name}</h4>
                        <span className="text-xs text-wander-text/70 font-medium block">{t.location}</span>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-wander-text/60 bg-[#f3efe8] px-2.5 py-1 rounded-full font-bold">
                      {t.date}
                    </span>
                  </div>

                  {/* Stars & Vehicle Tag */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex gap-1">
                      {[...Array(t.rating)].map((_, idx) => (
                        <Star key={idx} size={16} className="fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-xs bg-emerald-500/15 text-emerald-800 font-bold px-3 py-1 rounded-full border border-emerald-500/20">
                      ✔ Đã mua {t.vehicle}
                    </span>
                  </div>

                  <p className="text-sm font-inter text-wander-text/90 leading-relaxed italic">
                    "{t.comment}"
                  </p>
                </div>

                <div className="pt-6 border-t border-[#1f3d47]/10 mt-6 flex items-center justify-between text-xs font-bold text-emerald-700">
                  <span className="flex items-center gap-1.5"><CheckCircle size={15} /> Giao dịch xác thực tại Thế Quỳnh EV</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <a
              href={`tel:${store.phone}`}
              className="inline-flex items-center gap-2.5 px-8 py-4 btn-depth-orange text-white rounded-full font-bold text-sm shadow-xl hover:scale-105 transition-all"
            >
              <PhoneCall size={18} className="animate-pulse" />
              <span>Gọi {store.phone} Để Nhận Tư Vấn & Báo Giá Ưu Đãi Hôm Nay</span>
            </a>
          </div>
        </div>
      ) : (
        <div className="glass-promax rounded-[44px] p-8 sm:p-14 border border-white/80 shadow-2xl animate-fade-in relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-wander-orange/15 rounded-full blur-3xl pointer-events-none" />
          
          <div className="text-center max-w-3xl mx-auto mb-12 relative z-10">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 font-inter mb-2.5 block flex items-center justify-center gap-1.5">
              <Sparkles size={16} className="text-wander-orange" /> {installmentInfo.title}
            </span>
            <h3 className="text-3xl sm:text-5xl font-outfit font-bold text-wander-dark drop-shadow-xs">
              {installmentInfo.subtitle}
            </h3>
            <p className="text-sm sm:text-base font-inter text-wander-text/80 mt-3">
              Quy trình xét duyệt siêu tốc, chỉ cần CCCD gắn chip, không giữ giấy tờ gốc, áp dụng cho mọi dòng xe DiBao và LTB Bike.
            </p>
          </div>

          {/* 4 Steps Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative z-10 mb-12">
            {installmentInfo.steps.map((item, idx) => (
              <div
                key={idx}
                className="bg-white/80 backdrop-blur-md rounded-[32px] p-7 border border-white shadow-md flex flex-col justify-between group hover:shadow-xl hover:-translate-y-1.5 transition-all"
              >
                <div>
                  <span className="text-4xl font-outfit font-black text-wander-orange/20 group-hover:text-wander-orange transition-colors duration-300 block mb-4">
                    {item.step}
                  </span>
                  <h4 className="text-xl font-outfit font-bold text-wander-dark mb-2 group-hover:text-wander-orange transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-sm font-inter text-wander-text/80 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-black/5 flex items-center justify-between text-xs font-bold text-wander-dark">
                  <span>Duyệt hồ sơ nhanh</span>
                  <span className="text-emerald-700">✔ 15 phút</span>
                </div>
              </div>
            ))}
          </div>

          {/* Installment Call to Action Banner */}
          <div className="bg-gradient-to-r from-wander-dark to-[#2a5260] text-white p-8 sm:p-10 rounded-[32px] border border-white/20 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
            <div className="space-y-2 text-center sm:text-left">
              <h4 className="text-2xl sm:text-3xl font-outfit font-bold text-white">Bạn Cần Hỗ Trợ Lên Hồ Sơ Trả Góp Online?</h4>
              <p className="text-sm font-inter text-white/80 max-w-xl">
                Gửi ảnh CCCD qua Zalo <strong>{store.phone}</strong> hoặc gọi điện trực tiếp, chuyên viên tài chính của Thế Quỳnh sẽ định giá và tính bảng lãi suất chi tiết cho bạn ngay!
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0">
              <a
                href={`tel:${store.phone}`}
                className="px-8 py-4 btn-depth-orange text-white rounded-full font-bold text-sm shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2"
              >
                <PhoneCall size={18} className="animate-pulse" />
                <span>Gọi Lên Hồ Sơ: {store.phone}</span>
              </a>
              {store.social.zalo && (
                <a
                  href={store.social.zalo}
                  target="_blank"
                  rel="noreferrer"
                  className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/30 text-white rounded-full font-bold text-sm shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-2 font-mono"
                >
                  <span>Chat Zalo</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
