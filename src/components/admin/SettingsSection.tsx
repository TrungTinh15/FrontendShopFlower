import { Lock, ShoppingBag, Settings, Users } from 'lucide-react';

interface SettingsSectionProps {
  isSettingsUnlocked: boolean;
  setIsSettingsUnlocked: (unlocked: boolean) => void;
  settingsPasswordInput: string;
  setSettingsPasswordInput: (input: string) => void;
  settingsError: string;
  setSettingsError: (error: string) => void;
  settings: any;
  setSettings: (settings: any) => void;
}

export const SettingsSection = ({
  isSettingsUnlocked,
  setIsSettingsUnlocked,
  settingsPasswordInput,
  setSettingsPasswordInput,
  settingsError,
  setSettingsError,
  settings,
  setSettings
}: SettingsSectionProps) => {
  if (!isSettingsUnlocked) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="w-full max-w-md space-y-8 rounded-3xl border border-zinc-100 bg-white p-12 shadow-sm text-center">
          <div className="mx-auto h-16 w-16 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-500 mb-6">
            <Lock className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-serif font-light text-zinc-900">Yêu cầu mật khẩu</h2>
          <p className="text-sm text-zinc-400 font-serif italic mb-8">Vui lòng nhập mật khẩu quản trị để truy cập cài đặt hệ thống.</p>
          
          <div className="space-y-4">
            <input 
              type="password" 
              placeholder="Nhập mật khẩu..."
              value={settingsPasswordInput}
              onChange={(e) => {
                setSettingsPasswordInput(e.target.value);
                setSettingsError('');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  if (settingsPasswordInput === 'admin123') {
                    setIsSettingsUnlocked(true);
                  } else {
                    setSettingsError('Mật khẩu không chính xác!');
                  }
                }
              }}
              className="w-full rounded-2xl border border-zinc-100 bg-zinc-50 px-6 py-4 text-center text-sm outline-none focus:border-rose-500 transition-all"
            />
            {settingsError && <p className="text-[10px] font-bold text-rose-500 uppercase tracking-widest">{settingsError}</p>}
            
            <button 
              onClick={() => {
                if (settingsPasswordInput === 'admin123') {
                  setIsSettingsUnlocked(true);
                } else {
                  setSettingsError('Mật khẩu không chính xác!');
                }
              }}
              className="flora-button-primary w-full !py-4"
            >
              XÁC NHẬN TRUY CẬP
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl space-y-12">
      <section className="space-y-6">
        <div className="flex items-center gap-4 border-b border-zinc-100 pb-4">
          <div className="h-10 w-10 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-500">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl font-serif font-medium text-zinc-900">Thông tin cửa hàng</h2>
            <p className="text-xs text-zinc-400 font-serif italic">Cấu hình thông tin cơ bản của shop</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 px-1">Tên cửa hàng</label>
            <input 
              type="text" 
              value={settings.storeName}
              onChange={(e) => setSettings({...settings, storeName: e.target.value})}
              className="w-full rounded-2xl border border-zinc-100 bg-white px-6 py-4 text-sm outline-none focus:border-rose-500 transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 px-1">Email liên hệ</label>
            <input 
              type="email" 
              value={settings.storeEmail}
              onChange={(e) => setSettings({...settings, storeEmail: e.target.value})}
              className="w-full rounded-2xl border border-zinc-100 bg-white px-6 py-4 text-sm outline-none focus:border-rose-500 transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 px-1">Số điện thoại</label>
            <input 
              type="text" 
              value={settings.storePhone}
              onChange={(e) => setSettings({...settings, storePhone: e.target.value})}
              className="w-full rounded-2xl border border-zinc-100 bg-white px-6 py-4 text-sm outline-none focus:border-rose-500 transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 px-1">Địa chỉ</label>
            <input 
              type="text" 
              value={settings.storeAddress}
              onChange={(e) => setSettings({...settings, storeAddress: e.target.value})}
              className="w-full rounded-2xl border border-zinc-100 bg-white px-6 py-4 text-sm outline-none focus:border-rose-500 transition-all"
            />
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center gap-4 border-b border-zinc-100 pb-4">
          <div className="h-10 w-10 rounded-2xl bg-zinc-50 flex items-center justify-center text-zinc-500">
            <Settings className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl font-serif font-medium text-zinc-900">Hệ thống & Mạng xã hội</h2>
            <p className="text-xs text-zinc-400 font-serif italic">Quản lý các kết nối và chế độ vận hành</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 px-1">Facebook URL</label>
            <input 
              type="text" 
              value={settings.facebook}
              onChange={(e) => setSettings({...settings, facebook: e.target.value})}
              className="w-full rounded-2xl border border-zinc-100 bg-white px-6 py-4 text-sm outline-none focus:border-rose-500 transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 px-1">Instagram URL</label>
            <input 
              type="text" 
              value={settings.instagram}
              onChange={(e) => setSettings({...settings, instagram: e.target.value})}
              className="w-full rounded-2xl border border-zinc-100 bg-white px-6 py-4 text-sm outline-none focus:border-rose-500 transition-all"
            />
          </div>
          
          <div className="flex items-center justify-between rounded-3xl border border-zinc-100 bg-white p-6 sm:col-span-2">
            <div>
              <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-widest">Chế độ bảo trì</h3>
              <p className="text-xs text-zinc-400">Tạm thời đóng cửa hàng để bảo trì hệ thống</p>
            </div>
            <button 
              onClick={() => setSettings({...settings, maintenanceMode: !settings.maintenanceMode})}
              className={`relative h-6 w-12 rounded-full transition-colors ${settings.maintenanceMode ? 'bg-rose-500' : 'bg-zinc-200'}`}
            >
              <div className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${settings.maintenanceMode ? 'left-7' : 'left-1'}`} />
            </button>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center gap-4 border-b border-zinc-100 pb-4">
          <div className="h-10 w-10 rounded-2xl bg-zinc-50 flex items-center justify-center text-zinc-500">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl font-serif font-medium text-zinc-900">Bảo mật</h2>
            <p className="text-xs text-zinc-400 font-serif italic">Thay đổi mật khẩu quản trị</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 px-1">Mật khẩu hiện tại</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full rounded-2xl border border-zinc-100 bg-white px-6 py-4 text-sm outline-none focus:border-rose-500 transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 px-1">Mật khẩu mới</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full rounded-2xl border border-zinc-100 bg-white px-6 py-4 text-sm outline-none focus:border-rose-500 transition-all"
            />
          </div>
        </div>
      </section>

      <div className="flex justify-end pt-6">
        <button 
          onClick={() => {}}
          className="flora-button-primary !py-4 !px-12"
        >
          LƯU TẤT CẢ THAY ĐỔI
        </button>
      </div>
    </div>
  );
};
