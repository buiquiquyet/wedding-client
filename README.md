# Wedding Invitation — React + Vite + Tailwind CSS 4

## Cài đặt
Yêu cầu Node.js 20.19+ hoặc 22.12+.

```bash
npm install
npm run dev
```

Mở địa chỉ Vite hiển thị trong terminal (thường là http://localhost:5173).

## URL riêng cho từng khách mời

Mẫu URL ngắn:

```text
http://localhost:5173/kvxa/ban-quyet-va-nguoi-thuong
http://localhost:5173/kvxa/gia-dinh-anh-minh
http://localhost:5173/kvxa/chi-lan
```

Danh sách tên và slug được quản lý tại `src/data/guests.ts`.
Thêm khách mới bằng cách thêm `{ slug: 'slug-khong-dau', name: 'Tên hiển thị' }`.

Ví dụ:
```ts
{ slug: 'ban-tuan', name: 'Bạn Tuấn' }
```
URL sẽ là `/kvxa/ban-tuan`.

Nếu slug chưa có trong danh sách, ứng dụng tự chuyển slug thành tên hiển thị dạng chữ hoa đầu từ.

## Màn hình mở thiệp
- Ảnh phong bì được cắt trực tiếp từ ảnh tham chiếu do người dùng cung cấp.
- Tên khách được thay động theo slug trên URL.
- Nhấn vào vị trí con dấu ở giữa phong bì để mở nội dung thiệp.

## Thay ảnh
Ảnh bìa: `public/images/envelope-cover.jpg`.
Ảnh album và ảnh hero trong `src/pages/InvitationPage.tsx` đang dùng ảnh mẫu Unsplash; thay URL bằng ảnh cưới của bạn.

## Lưu ý
- Đây là frontend React; RSVP hiện chỉ minh họa trạng thái trên giao diện, chưa lưu MongoDB.
- Nút nhạc là giao diện bật/tắt; cần thêm file audio và tích hợp phát nhạc thực tế.
- Giao diện dùng Tailwind utility classes. `src/index.css` chỉ import Tailwind CSS 4, không chứa CSS tùy chỉnh.

## Build
```bash
npm run build
npm run preview
```


## Bộ ảnh thiết kế bìa (ảnh local)

Đặt đủ 6 file ảnh bạn đang có vào `public/images/` với đúng tên:
- `an.png` — ảnh cô dâu chú rể
- `bg-landing.jpg` — ảnh nền tranh
- `hoa-1.png`, `hoa-2.png` — hai cụm hoa trang trí
- `tay.png` — hình bàn tay hướng dẫn nhấn
- `thiep.png` — phong bì thiệp

Màn hình mở thiệp được dựng theo kiểu layer từ các ảnh trên, có hiệu ứng xuất hiện lần lượt, phong bì chuyển động nhẹ, bàn tay nhấp nháy và hoa đi vào từ hai bên. Khung mở thiệp dùng `h-[100dvh]` + `overflow-hidden` nên chiều cao tối đa đúng một màn hình; trên màn hình thấp, các lớp vẫn giữ tỷ lệ tương đối.

**Lưu ý:** Bạn mới gửi ảnh chụp danh sách tên file, chưa gửi 6 file ảnh gốc. Vì vậy zip này có code tham chiếu đúng đường dẫn, nhưng bạn cần copy ảnh gốc vào `public/images/` như danh sách trên. Không cần đổi tên file.
