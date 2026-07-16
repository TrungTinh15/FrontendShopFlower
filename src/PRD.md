# Flower Shop - Product Requirement Document (PRD)

## 1. Giới thiệu

Flower Shop là nền tảng thương mại điện tử cho phép khách hàng dễ dàng tìm kiếm, đặt mua và thanh toán các loại hoa trực tuyến.

Mục tiêu:
- Đặt hoa nhanh trong vài phút.
- Giao diện đẹp, hiện đại.
- Quản lý đơn hàng dễ dàng.
- Hỗ trợ nhiều hình thức thanh toán.

---

## 2. Đối tượng sử dụng

### Khách hàng
- Xem sản phẩm
- Tìm kiếm
- Đặt hàng
- Thanh toán
- Theo dõi đơn hàng

### Quản trị viên
- Quản lý sản phẩm
- Quản lý danh mục
- Quản lý đơn hàng
- Quản lý người dùng
- Thống kê doanh thu

---

## 3. Chức năng chính

### Authentication
- Đăng ký
- Đăng nhập
- Quên mật khẩu
- Đăng xuất

### Product
- Danh sách hoa
- Chi tiết hoa
- Tìm kiếm
- Lọc
- Sắp xếp

### Cart
- Thêm giỏ hàng
- Cập nhật số lượng
- Xóa sản phẩm

### Checkout
- Nhập địa chỉ
- Chọn thanh toán
- Đặt hàng

### Order
- Lịch sử mua
- Chi tiết đơn
- Trạng thái

### Admin
- CRUD sản phẩm
- CRUD danh mục
- CRUD banner
- CRUD mã giảm giá
- Quản lý khách hàng
- Dashboard

---

## 4. Phi chức năng

- Responsive
- SEO
- Tốc độ tải < 3s
- Hỗ trợ Mobile
- JWT Authentication
- Upload Cloudinary

---

## 5. Công nghệ

Frontend
- NextJS
- TypeScript
- TailwindCSS
- Redux Toolkit

Backend
- NodeJS
- Express
- MongoDB
- JWT

Storage
- Cloudinary