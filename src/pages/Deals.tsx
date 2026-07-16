import { Sparkles, Gift, Percent, Calendar } from 'lucide-react';

export function Deals() {
  const deals = [
    {
      title: "Ưu đãi khách hàng mới",
      desc: "Giảm ngay 10% cho đơn hàng đầu tiên khi đăng ký tài khoản tại Flora.",
      code: "WELCOME10",
      icon: Gift
    },
    {
      title: "Combo hoa & Quà tặng",
      desc: "Tiết kiệm đến 15% khi mua kèm hoa với nến thơm hoặc gấu bông.",
      code: "COMBO15",
      icon: Sparkles
    },
    {
      title: "Ưu đãi sinh nhật",
      desc: "Tặng voucher 50.000đ cho khách hàng có sinh nhật trong tháng.",
      code: "BDAY50",
      icon: Calendar
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFCFB] py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-light text-zinc-900 mb-4">Bộ sưu tập mới & Ưu đãi</h1>
          <p className="text-sm text-zinc-400 font-serif italic">Khám phá những mẫu hoa mới nhất và nhận quà tặng</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {deals.map((deal, index) => (
            <div key={index} className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-sm text-center relative overflow-hidden">
              <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-rose-50 opacity-50" />
              <div className="relative">
                <div className="h-16 w-16 mx-auto rounded-2xl bg-rose-50 flex items-center justify-center text-rose-500 mb-6">
                  <deal.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-serif font-medium text-zinc-900 mb-3">{deal.title}</h3>
                <p className="text-sm text-zinc-500 mb-6 leading-relaxed">{deal.desc}</p>
                <div className="bg-zinc-50 p-4 rounded-2xl border border-dashed border-zinc-200">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1">Mã ưu đãi</p>
                  <p className="text-lg font-mono font-bold text-zinc-900 tracking-tighter">{deal.code}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-zinc-900 p-12 rounded-3xl text-center text-white">
          <Percent className="h-10 w-10 mx-auto mb-6 text-rose-500" />
          <h2 className="text-3xl font-serif font-light mb-4">Nhận thông báo ưu đãi sớm nhất</h2>
          <p className="text-zinc-400 text-sm mb-8 max-w-lg mx-auto leading-relaxed">
            Đăng ký nhận bản tin của Flora để không bỏ lỡ các bộ sưu tập hoa mới và mã giảm giá độc quyền hàng tuần.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Email của bạn..." 
              className="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-3 text-sm outline-none focus:border-rose-500 transition-all"
            />
            <button className="bg-rose-500 text-white px-8 py-3 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-rose-600 transition-all">
              ĐĂNG KÝ NGAY
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
