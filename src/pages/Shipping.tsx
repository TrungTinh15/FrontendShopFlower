import { Truck, Clock, Shield, MapPin } from 'lucide-react';

export function Shipping() {
  const methods = [
    {
      title: "Giao hoa hỏa tốc (2H)",
      desc: "Giao hoa trong vòng 2 giờ nội thành TP.HCM cho các đơn hàng đặt trước 17h.",
      price: "50.000đ - 100.000đ",
      icon: Clock
    },
    {
      title: "Giao hoa tiêu chuẩn",
      desc: "Giao hoa trong ngày theo khung giờ bạn chọn (Sáng, Chiều, Tối).",
      price: "Miễn phí (Nội thành)",
      icon: Truck
    },
    {
      title: "Giao hoa ngoại thành",
      desc: "Giao hoa đến các khu vực ngoại thành TP.HCM (Bình Chánh, Hóc Môn, Củ Chi).",
      price: "150.000đ - 250.000đ",
      icon: MapPin
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFCFB] py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-light text-zinc-900 mb-4">Giao hàng hỏa tốc</h1>
          <p className="text-sm text-zinc-400 font-serif italic">Đảm bảo hoa tươi đến tay bạn nhanh nhất</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {methods.map((method, index) => (
            <div key={index} className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-sm text-center">
              <div className="h-16 w-16 mx-auto rounded-2xl bg-rose-50 flex items-center justify-center text-rose-500 mb-6">
                <method.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-serif font-medium text-zinc-900 mb-3">{method.title}</h3>
              <p className="text-sm text-zinc-500 mb-4 leading-relaxed">{method.desc}</p>
              <p className="text-sm font-bold text-rose-500 uppercase tracking-widest">{method.price}</p>
            </div>
          ))}
        </div>

        <div className="bg-zinc-50 p-12 rounded-3xl border border-zinc-100">
          <div className="flex items-center gap-4 mb-8">
            <Shield className="h-6 w-6 text-rose-500" />
            <h3 className="text-xl font-serif font-medium text-zinc-900">Cam kết giao hàng</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-zinc-600">
            <div className="space-y-4">
              <p className="flex items-start gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500 mt-2 shrink-0"></span>
                Hoa được bảo quản trong túi chuyên dụng, giữ nước và độ tươi trong suốt quá trình vận chuyển.
              </p>
              <p className="flex items-start gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500 mt-2 shrink-0"></span>
                Shipper được đào tạo chuyên nghiệp để xử lý các mẫu hoa tinh xảo, tránh dập nát.
              </p>
            </div>
            <div className="space-y-4">
              <p className="flex items-start gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500 mt-2 shrink-0"></span>
                Chụp ảnh hoa thực tế gửi khách hàng trước khi giao và sau khi nhận.
              </p>
              <p className="flex items-start gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500 mt-2 shrink-0"></span>
                Hoàn tiền 100% nếu hoa bị hư hỏng hoặc giao sai mẫu so với cam kết.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
