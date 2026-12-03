# Memevault — Mystery Drop 2026

Web tĩnh HTML/CSS/ES Modules, không cần build hoặc backend. 128 meme, 5 độ hiếm, mở rương sau 5 lần chạm và bảo hiểm Thần thoại ở lượt thứ 10. Tiến độ lưu trên trình duyệt của từng thiết bị.

## Chạy thử

Chạy `python -m http.server 4173`, mở http://localhost:4173. Không mở trực tiếp index.html bằng file:// vì ES Modules cần HTTP.

## Đưa lên Netlify

- Giải nén `meme-lootbox-netlify.zip`, kéo thư mục chứa trực tiếp `index.html` vào https://app.netlify.com/drop.
- Nếu kết nối Git: để trống Build command; Publish directory là `.`. File `netlify.toml` đã khai báo thư mục publish và security headers.
- Không cần biến môi trường, khóa API hay cài thư viện.
- ZIP chỉ gồm website, cấu hình Netlify và hướng dẫn; không chứa công cụ kiểm tra.

## Nội dung và âm thanh

Bổ sung 24 meme Thần Thoại mới, nâng nhóm này từ 3 lên 27 meme (Shrek, Epic Sax Guy, Crab Rave, Numa Numa, Shooting Stars, v.v.). VFX/SFX, tỷ lệ rơi và bảo hiểm giữ nguyên. Tiến độ đã lưu tiếp tục sử dụng được.

- Giữ 24 meme ban đầu; thêm 104 meme cùng caption tiếng Việt, tổng 128 ID khác nhau.
- Hình ảnh hiện là minh họa Canvas/emoji; 104 meme bổ sung dùng poster động với màu sắc, tên, biểu tượng và caption riêng. Không bao gồm 128 ảnh/GIF gốc.
- Âm thanh là hiệu ứng tổng hợp Web Audio, không phải bản thu tiếng nói hay audio gốc. Có tắt tiếng, chỉnh âm lượng và lưu tùy chọn.
- Nút clip mở liên kết hoặc kết quả tìm kiếm YouTube. Website chạy không cần dịch vụ ảnh/âm thanh ngoài; liên kết clip cần internet.
- Có bộ lọc độ hiếm, trạng thái, tìm kiếm không dấu, xem trước chưa mở khóa và xem lại meme đã có. Xem trước không cộng tiến độ.
- Tỷ lệ thường: Thần thoại 0,5%, Huyền thoại 4,5%, Sử thi 15%, Hiếm 35%, Thường 45%. Chọn độ hiếm trước, sau đó ưu tiên meme chưa có trong nhóm. Bảo hiểm và link cố định lượt đầu là ngoại lệ.

## Hiệu ứng và accessibility

Áp dụng Modern Web Guidance: native dialog, bàn phím, focus hiển thị rõ, phóng to trang, giảm chuyển động theo hệ thống và nút tạm dừng hiệu ứng. Canvas dừng khi tab ẩn. Nếu localStorage bị chặn, vẫn chơi được trong phiên.

## Gửi link cố định meme đầu tiên

Thêm `?first=rick`, `?first=coffin`, `?first=gigachad`, `?first=emotional`, `?first=concaidit`, hoặc ID bất kỳ trong `js/memes-data.js` / `js/memes-extra.js`. Chỉ tác động lượt mở đầu của mỗi lần tải trang.

## Thay ảnh/GIF/video của bạn

Đặt media trong `assets/memes/`, sửa `customGif` trên meme tương ứng, ví dụ `customGif: "assets/memes/banana-cat.gif"`. Hỗ trợ GIF, ảnh, MP4 và WebM. GIF chuyển sang Canvas khi tạm dừng vì GIF không có API pause. Media lỗi quay về Canvas.

## Kiểm tra

Bản 128 meme đã kiểm tra dữ liệu: 128 ID và số thứ tự riêng biệt, 27 meme Thần Thoại, trường dữ liệu hợp lệ; đối chiếu xác nhận VFX/SFX và logic chơi không đổi. Bản 104 meme trước đó đã kiểm tra Chrome headless: render các cảnh Canvas, mở rương, lưu sau reload, bảo hiểm lượt 10, xem trước không cộng tiến độ, tìm kiếm, bộ lọc, dialog/Escape, mute, giảm chuyển động, localStorage hỏng và responsive 360/390/768/1440px.

Script tại `.ui-check/check.cjs`. Cài `npm install --prefix .ui-check --no-package-lock playwright`, chạy `node .ui-check/check.cjs`. Script dùng Chrome mặc định trên Windows, cấp nội dung qua route interception, không cần server. Ảnh kiểm tra tại `.ui-check/desktop.png`, `.ui-check/mobile.png`, `.ui-check/reveal.png`.
