interface SettingsTabProps {
  user: any;
  settingsForm: any;
  setSettingsForm: (form: any) => void;
  onUpdate: (e: React.FormEvent) => void;
}

export function SettingsTab({ user, settingsForm, setSettingsForm, onUpdate }: SettingsTabProps) {
  return (
    <section>
      <h2 className="text-2xl font-serif text-zinc-900 mb-8">Cài đặt tài khoản</h2>
      <form 
        onSubmit={onUpdate}
        className="bg-white p-10 rounded-[3rem] border border-zinc-100 shadow-sm space-y-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase ml-4">Họ và tên</label>
            <input 
              type="text" 
              value={settingsForm.name} 
              onChange={e => setSettingsForm({ ...settingsForm, name: e.target.value })}
              className="w-full h-14 rounded-full bg-zinc-50 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-500/20 px-6 text-sm outline-none transition-all" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase ml-4">Email</label>
            <input type="email" value={user.email} disabled className="w-full h-14 rounded-full bg-zinc-100 border-transparent px-6 text-sm outline-none cursor-not-allowed opacity-60" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase ml-4">Số điện thoại</label>
            <input 
              type="tel" 
              value={settingsForm.phone} 
              onChange={e => setSettingsForm({ ...settingsForm, phone: e.target.value })}
              className="w-full h-14 rounded-full bg-zinc-50 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-500/20 px-6 text-sm outline-none transition-all" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase ml-4">Mật khẩu mới</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={settingsForm.password}
              onChange={e => setSettingsForm({ ...settingsForm, password: e.target.value })}
              className="w-full h-14 rounded-full bg-zinc-50 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-500/20 px-6 text-sm outline-none transition-all" 
            />
          </div>
        </div>
        <div className="pt-4">
          <button type="submit" className="h-14 px-10 rounded-full bg-zinc-900 text-white text-[10px] font-bold tracking-widest uppercase hover:bg-rose-500 transition-all shadow-xl shadow-zinc-900/10">
            Lưu thay đổi
          </button>
        </div>
      </form>
    </section>
  );
}
