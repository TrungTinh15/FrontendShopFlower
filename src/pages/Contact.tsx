import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { contactService } from '../services/api';
import { useToastStore } from '../store/useToastStore';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const { showToast } = useToastStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await contactService.sendMessage(formData);
      showToast('Thành công', 'Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất có thể.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      showToast('Lỗi', 'Không thể gửi tin nhắn. Vui lòng thử lại sau.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] pb-32">
      {/* Header */}
      <div className="bg-white border-b border-zinc-100 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="mb-4 block text-xs font-bold tracking-[0.3em] text-rose-500 uppercase">Liên hệ</span>
          <h1 className="text-5xl font-serif font-light text-zinc-900 mb-6">Kết Nối Với <span className="italic">Flora</span></h1>
          <p className="mx-auto max-w-2xl text-zinc-400 font-serif italic">
            Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn. Hãy để lại lời nhắn hoặc ghé thăm cửa hàng của chúng tôi.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Contact Info & Form */}
          <div className="space-y-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-rose-500">
                  <MapPin className="h-5 w-5" />
                  <h3 className="text-xs font-bold tracking-widest uppercase text-zinc-900">Địa chỉ</h3>
                </div>
                <p className="text-sm text-zinc-500 leading-relaxed pl-8">
                  123 Đường Lê Lợi, Quận Ninh Kiều,<br />
                  TP. Cần Thơ, Việt Nam
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-rose-500">
                  <Phone className="h-5 w-5" />
                  <h3 className="text-xs font-bold tracking-widest uppercase text-zinc-900">Điện thoại</h3>
                </div>
                <p className="text-sm text-zinc-500 leading-relaxed pl-8">
                  Hotline: 1900 8888<br />
                  Zalo: 0787 807 839
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-rose-500">
                  <Mail className="h-5 w-5" />
                  <h3 className="text-xs font-bold tracking-widest uppercase text-zinc-900">Email</h3>
                </div>
                <p className="text-sm text-zinc-500 leading-relaxed pl-8">
                  hello@flora.vn<br />
                  support@flora.vn
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-rose-500">
                  <Clock className="h-5 w-5" />
                  <h3 className="text-xs font-bold tracking-widest uppercase text-zinc-900">Giờ mở cửa</h3>
                </div>
                <p className="text-sm text-zinc-500 leading-relaxed pl-8">
                  Thứ 2 - Chủ Nhật<br />
                  08:00 AM - 09:00 PM
                </p>
              </div>
            </div>

            <div className="bg-white p-10 rounded-[2.5rem] border border-zinc-100 shadow-sm">
              <h2 className="text-2xl font-serif text-zinc-900 mb-8">Gửi lời nhắn cho chúng tôi</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase ml-4">Họ và tên</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Nguyễn Văn A"
                      className="w-full h-14 rounded-full bg-zinc-50 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-500/20 px-6 text-sm outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase ml-4">Email</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="email@example.com"
                      className="w-full h-14 rounded-full bg-zinc-50 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-500/20 px-6 text-sm outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase ml-4">Chủ đề</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Tư vấn đặt hoa..."
                    className="w-full h-14 rounded-full bg-zinc-50 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-500/20 px-6 text-sm outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase ml-4">Nội dung</label>
                  <textarea
                    rows={4}
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Bạn cần hỗ trợ điều gì?"
                    className="w-full rounded-[2rem] bg-zinc-50 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-500/20 p-6 text-sm outline-none transition-all resize-none"
                  />
                </div>
                <button type="submit" disabled={loading} className="flora-button-primary w-full !py-5 flex items-center justify-center gap-3 disabled:opacity-50">
                  <Send className="h-4 w-4" />
                  {loading ? 'ĐANG GỬI...' : 'GỬI LỜI NHẮN'}
                </button>
              </form>
            </div>
          </div>

          {/* Google Map */}
          <div className="h-full min-h-[600px] sticky top-[140px]">
            <div className="h-full w-full rounded-[3rem] overflow-hidden border border-zinc-100 shadow-sm bg-zinc-100 relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.669726937899!2d106.680069675904!3d10.7600!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f195438883b%3A0x633900957f0931a4!2zQ2jhu6MgSG9hIEjhu5MgVGjhu4sgS-G7uA!5e0!3m2!1svi!2svn!4v1715800000000!5m2!1svi!2svn"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Flora Boutique Map"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
