import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Loader2 } from 'lucide-react';
import axios from 'axios';

// Danh sách ảnh hoa cố định cực đẹp từ Unsplash
const FLOWER_IMAGES = [
  "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=800&q=80", // Pink Roses
  "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?w=800&q=80", // Tulips
  "https://images.unsplash.com/photo-1533616688419-b7a585564566?w=800&q=80", // White Lilies
  "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80", // Sunflowers
  "https://images.unsplash.com/photo-1508784411316-02b8cd4d3a3a?w=800&q=80", // Peonies
  "https://images.unsplash.com/photo-1550983058-ba68da983257?w=800&q=80", // Hydrangeas
  "https://images.unsplash.com/photo-1550983058-ba68da983257?w=800&q=80", // Hydrangeas
  "https://images.unsplash.com/photo-1550983058-ba68da983257?w=800&q=80", // Hydrangeas
  "https://images.unsplash.com/photo-1550983058-ba68da983257?w=800&q=80", // Hydrangeas
];

export function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/categories');
        setCategories(response.data);
      } catch (error) {
        console.error("Lỗi lấy danh mục:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FDFCFB]">
        <Loader2 className="h-8 w-8 animate-spin text-rose-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFCFB] pb-32">
      {/* HEADER */}
      <div className="bg-white border-b border-zinc-100 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-serif font-light tracking-tight text-zinc-900 mb-6">Danh mục hoa</h1>
          <p className="text-lg text-zinc-400 font-serif italic max-w-2xl mx-auto">
            Khám phá bộ sưu tập hoa tươi được thiết kế riêng cho từng dịp đặc biệt trong cuộc sống của bạn.
          </p>
        </div>
      </div>

      {/* DANH SÁCH DANH MỤC */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {categories.map((category: any, index) => (
            <motion.div
              key={category._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <Link to={`/products?category=${category.name}`} className="block space-y-6">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[3rem] bg-zinc-100 shadow-sm transition-all duration-700 group-hover:shadow-2xl group-hover:-translate-y-2">
                  <img
                    // Lấy ảnh từ mảng FLOWER_IMAGES dựa trên số thứ tự (index)
                    src={FLOWER_IMAGES[index % FLOWER_IMAGES.length]}
                    alt={category.name}
                    className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/10 transition-opacity group-hover:opacity-0" />
                  <div className="absolute bottom-10 left-10 right-10">
                    <div className="h-14 w-14 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center opacity-0 translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                      <ChevronRight className="h-6 w-6 text-zinc-900" />
                    </div>
                  </div>
                </div>
                <div className="px-4 text-center">
                  <h3 className="text-2xl font-serif text-zinc-900 mb-2">{category.name}</h3>
                  <p className="text-xs font-bold tracking-widest text-zinc-400 uppercase">
                    {category.description || 'Khám phá bộ sưu tập'}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}