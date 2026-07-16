import { ShieldCheck, RefreshCcw, Heart, MessageSquare } from 'lucide-react';

export function Returns() {
  const policies = [
    {
      title: "Chính sách đổi trả",
      desc: "Nếu hoa không đúng mẫu hoặc bị hư hỏng trong quá trình vận chuyển, Flora sẽ đổi mẫu mới hoặc hoàn tiền cho bạn.",
      icon: RefreshCcw
    },
    {
      title: "Cam kết chất lượng",
      desc: "Chúng tôi cam kết sử dụng hoa tươi nhập khẩu và hoa Đà Lạt loại 1, được tuyển chọn kỹ lưỡng mỗi ngày.",
      icon: ShieldCheck
    },
    {
      title: "Hỗ trợ tận tâm",
      desc: "Đội ngũ chăm sóc khách hàng luôn sẵn sàng lắng nghe và giải quyết mọi khiếu nại của bạn trong vòng 24 giờ.",
      icon: Heart
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFCFB] py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-light text-zinc-900 mb-4">Chính sách bảo hành</h1>
          <p className="text-sm text-zinc-400 font-serif italic">Niềm tin của bạn là ưu tiên hàng đầu của chúng tôi</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {policies.map((policy, index) => (
            <div key={index} className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-sm text-center">
              <div className="h-16 w-16 mx-auto rounded-2xl bg-rose-50 flex items-center justify-center text-rose-500 mb-6">
                <policy.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-serif font-medium text-zinc-900 mb-3">{policy.title}</h3>
              <p className="text-sm text-zinc-500 mb-4 leading-relaxed">{policy.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-zinc-50 p-12 rounded-3xl border border-zinc-100">
          <div className="flex items-center gap-4 mb-8">
            <MessageSquare className="h-6 w-6 text-rose-500" />
            <h3 className="text-xl font-serif font-medium text-zinc-900">Quy trình khiếu nại</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-zinc-600">
            <div className="space-y-4">
              <p className="flex items-start gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500 mt-2 shrink-0"></span>
                Chụp ảnh hoặc quay video mẫu hoa nhận được và gửi cho shop qua Zalo hoặc Fanpage.
              </p>
              <p className="flex items-start gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500 mt-2 shrink-0"></span>
                Cung cấp mã đơn hàng hoặc số điện thoại đặt hàng để shop kiểm tra thông tin.
              </p>
            </div>
            <div className="space-y-4">
              <p className="flex items-start gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500 mt-2 shrink-0"></span>
                Flora sẽ phản hồi và đưa ra phương án giải quyết (đổi hoa/hoàn tiền) trong vòng 30 phút.
              </p>
              <p className="flex items-start gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500 mt-2 shrink-0"></span>
                Mọi khiếu nại về chất lượng hoa tươi cần được gửi trong vòng 4 giờ kể từ khi nhận hoa.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
