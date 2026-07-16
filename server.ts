import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

// Khởi tạo cấu hình
dotenv.config();
const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3001;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/flora";

app.use(express.json());
app.use(cors());

// --- 1. ĐỊNH NGHĨA SCHEMAS (DATA MODELS) ---

const ProductSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  stock: Number,
  status: { type: String, default: 'Đang bán' },
  image: String,
  description: String
}, { timestamps: true });

const OrderSchema = new mongoose.Schema({
  code: String,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  address: Object,
  status: { type: String, default: 'pending' },
  items: Array,
  finalPrice: Number,
  paymentMethod: String,
  paymentStatus: { type: String, default: 'unpaid' }
}, { timestamps: true });

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'user' }
}, { timestamps: true });

const Product = mongoose.model("Product", ProductSchema);
const Order = mongoose.model("Order", OrderSchema);
const User = mongoose.model("User", UserSchema);

// --- 2. KẾT NỐI DATABASE THẬT ---
mongoose.connect(MONGODB_URI)
  .then(() => console.log("🌿 Kết nối MongoDB thành công!"))
  .catch(err => console.error("❌ Lỗi kết nối DB:", err));

async function startServer() {

  // --- 3. API ROUTES (DATA THẬT) ---

  // Lấy danh sách sản phẩm
  app.get("/api/products", async (req, res) => {
    try {
      const products = await Product.find();
      res.json({ success: true, products });
    } catch (err) {
      res.status(500).json({ success: false, message: "Lỗi Server" });
    }
  });

  // Đăng nhập (Sử dụng dữ liệu từ DB)
  app.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body;
    try {
      const user = await User.findOne({ email });
      if (user && user.password === password) { // Nên dùng bcrypt để so sánh pass ở thực tế
        res.json({
          success: true,
          data: { user, token: 'real-token-from-db' }
        });
      } else {
        res.status(401).json({ success: false, message: "Sai tài khoản hoặc mật khẩu" });
      }
    } catch (err) {
      res.status(500).json({ success: false });
    }
  });

  // LẤY ĐƠN HÀNG CỦA TÔI (SỬA LỖI CAST OBJECTID)
  app.get("/api/orders/my", async (req, res) => {
    try {
      // Ở thực tế bạn lấy userId từ token (req.user._id)
      const orders = await Order.find().sort({ createdAt: -1 });
      res.json({ success: true, orders });
    } catch (err) {
      res.status(500).json({ success: false });
    }
  });

  // Lấy chi tiết đơn hàng
  app.get("/api/orders/:id", async (req, res) => {
    try {
      const { id } = req.params;
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: "ID không hợp lệ" });
      }
      const order = await Order.findById(id);
      res.json({ success: true, data: order });
    } catch (err) {
      res.status(500).json({ success: false });
    }
  });

  // Tạo đơn hàng mới (Lưu vào DB)
  app.post("/api/orders", async (req, res) => {
    try {
      const { items, totalAmount, shippingAddress, paymentMethod } = req.body;
      const newOrder = new Order({
        code: 'ORD' + Math.floor(100000 + Math.random() * 900000),
        items,
        finalPrice: totalAmount,
        address: shippingAddress,
        paymentMethod,
        status: 'pending'
      });
      await newOrder.save();
      res.status(201).json({ success: true, data: newOrder });
    } catch (err) {
      res.status(500).json({ success: false });
    }
  });

  // Admin: Lấy tất cả đơn hàng
  app.get("/api/admin/orders", async (req, res) => {
    try {
      const orders = await Order.find().populate('userId', 'name').sort({ createdAt: -1 });
      res.json({ success: true, orders });
    } catch (err) {
      res.status(500).json({ success: false });
    }
  });

  // Admin: Cập nhật trạng thái
  app.put("/api/admin/orders/:id/status", async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const updatedOrder = await Order.findByIdAndUpdate(id, { status }, { new: true });
      res.json({ success: true, order: updatedOrder });
    } catch (err) {
      res.status(500).json({ success: false });
    }
  });

  // --- 4. VITE MIDDLEWARE ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => res.sendFile(path.join(distPath, 'index.html')));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Flora Server is running on http://localhost:${PORT}`);
  });
}

startServer();