import { HelpCircle, MessageCircle } from 'lucide-react';

export function FAQ() {
  const faqs = [
    {
      q: "Làm thế nào để hoa tươi lâu hơn?",
      a: "Bạn nên thay nước mỗi ngày, cắt tỉa cành theo góc 45 độ và để hoa ở nơi thoáng mát, tránh ánh nắng trực tiếp."
    },
    {
      q: "Shop có giao hoa trong ngày không?",
      a: "Có, Flora hỗ trợ giao hoa hỏa tốc trong vòng 2 giờ nội thành TP.HCM cho các đơn hàng đặt trước 17h."
    },
    {
      q: "Tôi có thể thay đổi mẫu hoa sau khi đặt không?",
      a: "Bạn có thể thay đổi trong vòng 30 phút sau khi đặt hàng nếu hoa chưa được bắt đầu cắm."
    },
    {
      q: "Shop có xuất hóa đơn VAT không?",
      a: "Có, chúng tôi hỗ trợ xuất hóa đơn điện tử cho các đơn hàng doanh nghiệp."
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFCFB] py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-light text-zinc-900 mb-4">Chăm sóc hoa & FAQ</h1>
          <p className="text-sm text-zinc-400 font-serif italic">Giải đáp các thắc mắc thường gặp của bạn</p>
        </div>

        <div className="space-y-8">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-sm">
              <div className="flex gap-4">
                <div className="h-10 w-10 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-500 shrink-0">
                  <HelpCircle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-serif font-medium text-zinc-900 mb-3">{faq.q}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 rounded-3xl bg-zinc-900 text-white text-center">
          <MessageCircle className="h-8 w-8 mx-auto mb-4 text-rose-500" />
          <h3 className="text-xl font-serif mb-2">Vẫn còn thắc mắc?</h3>
          <p className="text-zinc-400 text-sm mb-6">Liên hệ trực tiếp với chúng tôi để được hỗ trợ nhanh nhất.</p>
          <button className="bg-white text-zinc-900 px-8 py-3 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-rose-500 hover:text-white transition-all">
            CHAT VỚI CHÚNG TÔI
          </button>
        </div>
      </div>
    </div>
  );
}
