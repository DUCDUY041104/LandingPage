// --- USER PROVIDED CORE DATA STRUCTURES ---

export const store = {
  name: "Xe Điện Thế Quỳnh",

  slogan: "Uy tín tạo thương hiệu",

  description:
    "Xe Điện Thế Quỳnh chuyên phân phối các dòng xe điện chính hãng DiBao và LTB Bike với giá tốt, bảo hành dài hạn cùng nhiều dịch vụ hậu mãi.",

  phone: "0979740443",

  hotline: "0979740443",

  email: "thequynhbike@gmail.com",

  address: "Yên Nghĩa, Ý Yên, Nam Định",

  openingHours: {
    weekdays: "07:30 - 18:00",
    sunday: "08:00 - 17:00",
  },

  social: {
    facebook: "https://facebook.com/",
    zalo: "https://zalo.me/0979740443",
    youtube: "",
    tiktok: "",
  },

  policy: {
    warranty: "Bảo hành chính hãng lên tới 24 tháng",
    delivery: "Giao xe tận nơi",
    support: "Cứu hộ và sửa chữa tận nhà",
  },
};

export const services = [
  {
    id: 1,
    title: "Bảo dưỡng miễn phí",
    description: "Miễn phí lên đến 2 năm",
    icon: "Wrench",
  },
  {
    id: 2,
    title: "Kiểm tra ắc quy",
    description: "Kiểm tra định kỳ miễn phí",
    icon: "BatteryCharging",
  },
  {
    id: 3,
    title: "Sửa chữa tận nơi",
    description: "Hỗ trợ cứu hộ nhanh",
    icon: "Truck",
  },
  {
    id: 4,
    title: "Thu mua xe cũ",
    description: "Định giá nhanh, thu mua tận nơi",
    icon: "Recycle",
  },
  {
    id: 5,
    title: "Thay ắc quy tại nhà",
    description: "Chính hãng, bảo hành dài hạn",
    icon: "Home",
  },
  {
    id: 6,
    title: "Tặng mũ bảo hiểm",
    description: "Khi mua xe mới",
    icon: "Gift",
  },
];

export const brands = [
  {
    id: 1,
    name: "DiBao",
    logo: "/images/brands/dibao.png",
    fallbackLogo: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 2,
    name: "LTB Bike",
    logo: "/images/brands/ltb.png",
    fallbackLogo: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 3,
    name: "Vespa",
    logo: "/images/brands/vespa.png",
    fallbackLogo: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=300&q=80",
  },
];

export const categories = [
  {
    id: 1,
    name: "Xe điện Vespa",
    slug: "vespa",
    image: "/images/categories/vespa.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Xe điện Xmen",
    slug: "xmen",
    image: "/images/categories/xmen.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Xe điện học sinh",
    slug: "student",
    image: "/images/categories/student.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: "Xe máy điện",
    slug: "motorbike",
    image: "/images/categories/motorbike.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80",
  },
];

export const products = [
  {
    id: 1,
    slug: "dibao-vespa-pansy",
    name: "DiBao Vespa Pansy",
    brand: "DiBao",
    category: "Xe điện Vespa",
    thumbnail: "/images/products/dibao-vespa-red.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1000&q=80",
    image: "/images/products/dibao-vespa-red.jpg",
    gallery: [
      "/images/products/dibao-vespa-red.jpg",
      "/images/products/dibao-vespa-black.jpg",
      "/images/products/dibao-vespa-white.jpg",
    ],
    fallbackGallery: [
      "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1000&q=80"
    ],
    featured: true,
    isNew: true,
    inStock: true,
    price: null,
    oldPrice: null,
    displayPriceVND: "18.500.000đ (Giá tham khảo)",
    priceNum: 18500000,
    colors: ["Đỏ", "Đen", "Trắng"],
    colorHexes: ["#dc2626", "#1f2937", "#f8fafc"],
    warranty: "24 tháng",
    rating: 4.9,
    reviews: 186,
    description:
      "Dòng xe điện Vespa cao cấp của DiBao với thiết kế sang trọng, động cơ mạnh mẽ và tiết kiệm điện.",
    specifications: {
      battery: "60V-20Ah",
      motor: "800W",
      speed: "45-50 km/h",
      range: "70-80 km",
      charging: "6-8 giờ",
    },
    specs: ["Động cơ 800W", "Ắc quy 60V-20Ah", "Tốc độ 45-50 km/h", "Quãng đường 70-80 km"],
    tag: "DiBao Chính Hãng",
    tagColor: "bg-red-600 text-white font-bold shadow-md shadow-red-500/30",
  },
  {
    id: 2,
    slug: "ltb-xmen",
    name: "LTB Xmen",
    brand: "LTB Bike",
    category: "Xe điện Xmen",
    thumbnail: "/images/products/ltb-xmen.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=80",
    image: "/images/products/ltb-xmen.jpg",
    gallery: [
      "/images/products/ltb-xmen.jpg",
    ],
    fallbackGallery: [
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1000&q=80"
    ],
    featured: true,
    isNew: false,
    inStock: true,
    price: null,
    oldPrice: null,
    displayPriceVND: "14.800.000đ (Giá tham khảo)",
    priceNum: 14800000,
    colors: ["Đen", "Xanh", "Đỏ"],
    colorHexes: ["#1f2937", "#2563eb", "#dc2626"],
    warranty: "24 tháng",
    rating: 4.8,
    reviews: 142,
    description:
      "Thiết kế thể thao, cá tính mạnh mẽ, phuộc nhún êm ái cực kỳ phù hợp học sinh sinh viên.",
    specifications: {
      battery: "60V-20Ah",
      motor: "1000W",
      speed: "50 km/h",
      range: "80 km",
      charging: "6 giờ",
    },
    specs: ["Động cơ 1000W", "Ắc quy 60V-20Ah", "Tốc độ 50 km/h", "Quãng đường 80 km"],
    tag: "Thể Thao Xmen",
    tagColor: "bg-blue-600 text-white font-bold shadow-md shadow-blue-500/30",
  },
  {
    id: 3,
    slug: "i10-plus",
    name: "Xe điện i10 Plus",
    brand: "LTB Bike",
    category: "Xe điện",
    thumbnail: "/images/products/i10-plus.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=1000&q=80",
    image: "/images/products/i10-plus.jpg",
    gallery: [
      "/images/products/i10-plus.jpg",
    ],
    fallbackGallery: [
      "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1000&q=80"
    ],
    featured: true,
    isNew: true,
    inStock: true,
    price: null,
    oldPrice: null,
    displayPriceVND: "11.900.000đ (Giá tham khảo)",
    priceNum: 11900000,
    colors: ["Xanh rêu", "Trắng"],
    colorHexes: ["#365314", "#f8fafc"],
    warranty: "24 tháng",
    rating: 4.9,
    reviews: 215,
    description:
      "Xe điện nhỏ gọn, pin khỏe, thiết kế hiện đại, phù hợp đi học và đi làm hàng ngày cực kỳ bền bỉ.",
    specifications: {
      battery: "60V-20Ah",
      motor: "800W",
      speed: "45 km/h",
      range: "75 km",
      charging: "6 giờ",
    },
    specs: ["Động cơ 800W", "Quãng đường 75 km", "Tốc độ 45 km/h", "Sạc 6 giờ"],
    tag: "Phù Hợp Học Sinh",
    tagColor: "bg-emerald-600 text-white font-bold shadow-md shadow-emerald-500/30",
  },
  {
    id: 4,
    slug: "dibao-gogo-cross-2026",
    name: "DiBao Gogo Cross 2026",
    brand: "DiBao",
    category: "Xe điện Vespa",
    thumbnail: "/images/products/gogo.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1000&q=80",
    image: "/images/products/gogo.jpg",
    gallery: [
      "/images/products/gogo.jpg",
    ],
    fallbackGallery: [
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=80"
    ],
    featured: true,
    isNew: true,
    inStock: true,
    price: null,
    oldPrice: null,
    displayPriceVND: "19.200.000đ (Giá tham khảo)",
    priceNum: 19200000,
    colors: ["Cam nhám", "Xám titan", "Trắng ngọc trai"],
    colorHexes: ["#ea580c", "#475569", "#f8fafc"],
    warranty: "24 tháng",
    rating: 5.0,
    reviews: 98,
    description:
      "Ngoại hình lai tương lai bo tròn cực thời trang, dải đèn LED full chiều ngang, cốp siêu rộng 25L đựng trọn 2 mũ bảo hiểm.",
    specifications: {
      battery: "60V-20Ah",
      motor: "1200W Max",
      speed: "50 km/h",
      range: "80-90 km",
      charging: "6-8 giờ",
    },
    specs: ["Động cơ 1200W", "Cốp rộng 25L", "Tốc độ 50 km/h", "Quãng đường 90 km"],
    tag: "Thời Trang Tương Lai",
    tagColor: "bg-amber-600 text-white font-bold shadow-md shadow-amber-500/30",
  },
  {
    id: 5,
    slug: "ltb-qtek-pro",
    name: "LTB QTek Pro 2026",
    brand: "LTB Bike",
    category: "Xe điện",
    thumbnail: "/images/products/qtek.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1000&q=80",
    image: "/images/products/qtek.jpg",
    gallery: [
      "/images/products/qtek.jpg",
    ],
    fallbackGallery: [
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=1000&q=80"
    ],
    featured: true,
    isNew: true,
    inStock: true,
    price: null,
    oldPrice: null,
    displayPriceVND: "13.500.000đ (Giá tham khảo)",
    priceNum: 13500000,
    colors: ["Xanh Navy", "Đen sần"],
    colorHexes: ["#1e3a8a", "#18181b"],
    warranty: "24 tháng",
    rating: 4.9,
    reviews: 167,
    description:
      "Dòng xe đạp điện thế hệ mới với bộ khung thép hợp kim chịu tải 180kg, màn hình LCD chống chói và thẻ từ NFC khởi động thông minh.",
    specifications: {
      battery: "48V-20Ah",
      motor: "650W",
      speed: "42 km/h",
      range: "65-70 km",
      charging: "5-6 giờ",
    },
    specs: ["Thẻ từ NFC thông minh", "Màn hình LCD", "Chịu tải 180kg", "Quãng đường 70 km"],
    tag: "Công Nghệ NFC",
    tagColor: "bg-indigo-600 text-white font-bold shadow-md shadow-indigo-500/30",
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Chú Hùng - Phụ huynh học sinh",
    location: "Ý Yên, Nam Định",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    vehicle: "DiBao Vespa Pansy (Màu Đỏ)",
    rating: 5,
    comment: "Tôi vừa mua chiếc Vespa Pansy cho con gái học lớp 10 trường Ý Yên. Xe đi rất êm, sạc 1 lần đi cả tuần không hết pin. Chú Quỳnh tư vấn nhiệt tình, giao xe tận cổng nhà kèm thẻ bảo hành chính hãng 24 tháng.",
    date: "3 ngày trước"
  },
  {
    id: 2,
    name: "Em Mai Trang - Sinh viên",
    location: "Thành phố Nam Định",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    vehicle: "LTB Xmen Thể Thao",
    rating: 5,
    comment: "Dòng Xmen leo dốc cực khỏe, phuộc nhún êm không bị xóc khi đi đường gồ ghề. Cửa hàng có dịch vụ cứu hộ 24/7 gọi là có thợ đến kiểm tra ngay nên mình đi học ban tối rất yên tâm!",
    date: "1 tuần trước"
  },
  {
    id: 3,
    name: "Anh Tuấn - Nhân viên văn phòng",
    location: "Giao Thủy, Nam Định",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    vehicle: "DiBao Gogo Cross 2026",
    rating: 5,
    comment: "Xe đẹp xỉu, cốp để được cả laptop và 2 mũ bảo hiểm. Tiết kiệm tiền xăng mỗi tháng gần cả triệu đồng. Thủ tục trả góp qua CCCD duyệt rất nhanh chỉ trong 15 phút tại cửa hàng Thế Quỳnh.",
    date: "2 tuần trước"
  }
];

export const installmentInfo = {
  title: "Chính Sách Trả Góp 0% Lãi Suất",
  subtitle: "Sở hữu ngay xe điện DiBao & LTB Bike chỉ từ 650.000đ/tháng",
  steps: [
    { step: "01", title: "Chọn mẫu xe ưng ý", desc: "Đến trực tiếp showroom hoặc chọn xe online tại website" },
    { step: "02", title: "Chụp ảnh CCCD gắn chip", desc: "Không cần chứng minh thu nhập, không thế chấp tài sản" },
    { step: "03", title: "Duyệt hồ sơ nhanh 15 phút", desc: "Hợp tác chính thức với HomeCredit, HD Saison, MCredit" },
    { step: "04", title: "Nhận xe ngay tận nhà", desc: "Thanh toán trả trước từ 20-30% giá trị xe, phần còn lại trả dần" }
  ]
};

// --- UI COMPATIBILITY & ENRICHED ARRAYS FOR WEBSITE COMPONENTS ---

export const CATEGORIES = [
  { id: 'all', name: 'Tất Cả Sản Phẩm', count: products.length },
  { id: 'Xe điện Vespa', name: 'Xe Điện Vespa', count: products.filter(p => p.category === 'Xe điện Vespa').length },
  { id: 'Xe điện Xmen', name: 'Xe Điện Xmen', count: products.filter(p => p.category === 'Xe điện Xmen').length },
  { id: 'Xe điện', name: 'Xe Điện Học Sinh & Khác', count: products.filter(p => p.category === 'Xe điện').length },
  { id: 'services', name: 'Dịch Vụ Hậu Mãi', count: services.length, isService: true },
];

export const PRODUCTS = products.map(p => ({
  ...p,
  price: p.price !== null ? p.price : p.priceNum,
  originalPrice: p.oldPrice !== null ? p.oldPrice : (p.priceNum + 1500000),
}));

export const FEATURES = services.map(s => ({
  id: s.id,
  title: s.title,
  description: s.description,
  icon: s.icon,
}));

export const STORES = [
  {
    id: 'namdinh',
    name: store.name,
    address: store.address,
    status: `Mở Cửa • ${store.openingHours.weekdays} (CN: ${store.openingHours.sunday})`,
    availableBikes: 28,
    testRidesActive: 5,
    manager: 'Thế Quỳnh (Giám Đốc Cửa Hàng)',
    phone: store.phone,
    email: store.email,
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80'
  }
];

export default {
  store,
  services,
  brands,
  categories,
  products,
  testimonials,
  installmentInfo
};
