"use client";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User, ArrowRight, Phone } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { motion } from "framer-motion";
import { authService } from "../services/api";

export function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  // 👉 handle change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // 👉 submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await authService.register(form);

      // ✅ FIX theo backend của bạn
      setAuth(
        {
          _id: res._id,
          name: res.name,
          email: res.email,
          role: res.role,
          phone: res.phone,
        },
        res.token
      );

      navigate("/");
    } catch (err: any) {
      console.log("ERROR:", err);
      alert(err?.message || "Đăng ký thất bại");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-[2.5rem] p-12 shadow-sm border border-zinc-100"
      >
        {/* HEADER */}
        <div className="text-center mb-12">
          <Link
            to="/"
            className="text-4xl font-serif font-light tracking-tighter text-zinc-900 mb-6 block"
          >
            FLORA<span className="italic text-rose-500">.</span>
          </Link>

          <h2 className="text-2xl font-serif text-zinc-900 mb-2">
            Tham gia cùng chúng tôi
          </h2>

          <p className="text-sm text-zinc-400 font-serif italic">
            Tạo tài khoản để nhận nhiều ưu đãi hấp dẫn
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* NAME */}
          <div className="space-y-2">
            <label className="text-xs text-zinc-400 ml-4 uppercase">
              Họ tên
            </label>
            <div className="relative">
              <User className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-300" />
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Nguyễn Văn A"
                className="w-full h-14 rounded-full bg-zinc-50 pl-14 pr-6 text-sm outline-none focus:ring-2 focus:ring-rose-500/20"
              />
            </div>
          </div>

          {/* EMAIL */}
          <div className="space-y-2">
            <label className="text-xs text-zinc-400 ml-4 uppercase">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-300" />
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="hello@flora.vn"
                className="w-full h-14 rounded-full bg-zinc-50 pl-14 pr-6 text-sm outline-none focus:ring-2 focus:ring-rose-500/20"
              />
            </div>
          </div>

          {/* PHONE */}
          <div className="space-y-2">
            <label className="text-xs text-zinc-400 ml-4 uppercase">
              Số điện thoại
            </label>
            <div className="relative">
              <Phone className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-300" />
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                placeholder="0901 234 567"
                className="w-full h-14 rounded-full bg-zinc-50 pl-14 pr-6 text-sm outline-none focus:ring-2 focus:ring-rose-500/20"
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div className="space-y-2">
            <label className="text-xs text-zinc-400 ml-4 uppercase">
              Mật khẩu
            </label>
            <div className="relative">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-300" />
              <input
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                required
                placeholder="••••••••"
                className="w-full h-14 rounded-full bg-zinc-50 pl-14 pr-6 text-sm outline-none focus:ring-2 focus:ring-rose-500/20"
              />
            </div>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-14 rounded-full bg-zinc-900 text-white text-sm font-bold tracking-widest uppercase hover:bg-rose-500 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {isLoading ? "ĐANG XỬ LÝ..." : "ĐĂNG KÝ"}
            {!isLoading && <ArrowRight className="h-4 w-4" />}
          </button>
        </form>

        {/* FOOTER */}
        <div className="mt-12 pt-8 border-t border-zinc-100 text-center">
          <p className="text-sm text-zinc-400 italic">
            Đã có tài khoản?{" "}
            <Link
              to="/login"
              className="text-rose-500 font-bold hover:text-rose-600"
            >
              Đăng nhập
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}