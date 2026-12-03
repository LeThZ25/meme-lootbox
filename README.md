# Memevault — Mystery Drop 2026

Web tĩnh HTML/CSS/ES Modules, không cần build hoặc backend. 168 meme, 5 độ hiếm, mở rương sau 5 lần chạm và bảo hiểm Thần thoại ở lượt thứ 10. Tiến độ lưu trên trình duyệt của từng thiết bị.

## Chạy thử

Chạy `python -m http.server 4173`, mở http://localhost:4173. Không mở trực tiếp index.html bằng file:// vì ES Modules cần HTTP.

## Nội dung và âm thanh

Bổ sung 24 meme Thần Thoại mới, nâng nhóm này từ 3 lên 27 meme (Shrek, Epic Sax Guy, Crab Rave, Numa Numa, Shooting Stars, v.v.). Mỗi Thần Thoại có motif animation/VFX và nhạc hiệu tổng hợp riêng trong mythic-profiles.js; bảo hiểm lượt 10 luôn thành công. Tiến độ đã lưu tiếp tục sử dụng được.

- Giữ 24 meme ban đầu; thêm 144 meme cùng caption tiếng Việt, tổng 168 ID khác nhau.
- Hình ảnh hiện là minh họa Canvas/emoji; 144 meme bổ sung dùng poster động với màu sắc, tên, biểu tượng và caption riêng. Không bao gồm 168 ảnh/GIF gốc.
- Âm thanh là hiệu ứng tổng hợp Web Audio, không phải bản thu tiếng nói hay audio gốc. Có tắt tiếng, chỉnh âm lượng và lưu tùy chọn.
- Nút clip mở liên kết hoặc kết quả tìm kiếm YouTube. Website chạy không cần dịch vụ ảnh/âm thanh ngoài; liên kết clip cần internet.
- Có bộ lọc độ hiếm, trạng thái, tìm kiếm không dấu, xem trước chưa mở khóa và xem lại meme đã có. Xem trước không cộng tiến độ.
- Tỷ lệ thường: Thần thoại 0,25%, Huyền thoại 4,75%, Sử thi 15%, Hiếm 35%, Thường 45%. Chọn độ hiếm trước, sau đó ưu tiên meme chưa có trong nhóm. Bảo hiểm và link cố định lượt đầu là ngoại lệ.

## Hiệu ứng và accessibility

Áp dụng Modern Web Guidance: native dialog, bàn phím, focus hiển thị rõ, phóng to trang, giảm chuyển động theo hệ thống và nút tạm dừng hiệu ứng. Canvas dừng khi tab ẩn. Nếu localStorage bị chặn, vẫn chơi được trong phiên.

## Gửi link cố định meme đầu tiên

Thêm `?first=rick`, `?first=coffin`, `?first=gigachad`, `?first=emotional`, `?first=concaidit`, hoặc ID bất kỳ trong `js/memes-data.js` / `js/memes-extra.js`. Chỉ tác động lượt mở đầu của mỗi lần tải trang.

## Thay ảnh/GIF/video của bạn

Đặt media trong `assets/memes/`, sửa `customGif` trên meme tương ứng, ví dụ `customGif: "assets/memes/banana-cat.gif"`. Hỗ trợ GIF, ảnh, MP4 và WebM. GIF chuyển sang Canvas khi tạm dừng vì GIF không có API pause. Media lỗi quay về Canvas.

## Kiểm tra

Bản 168 meme đã kiểm tra dữ liệu: 168 ID và số thứ tự riêng biệt, 27 meme Thần Thoại, trường dữ liệu hợp lệ; đối chiếu xác nhận VFX/SFX và logic chơi không đổi. Bản 104 meme trước đó đã kiểm tra Chrome headless: render các cảnh Canvas, mở rương, lưu sau reload, bảo hiểm lượt 10, xem trước không cộng tiến độ, tìm kiếm, bộ lọc, dialog/Escape, mute, giảm chuyển động, localStorage hỏng và responsive 360/390/768/1440px.

Script tại `.ui-check/check.cjs`. Cài `npm install --prefix .ui-check --no-package-lock playwright`, chạy `node .ui-check/check.cjs`. Script dùng Chrome mặc định trên Windows, cấp nội dung qua route interception, không cần server. Ảnh kiểm tra tại `.ui-check/desktop.png`, `.ui-check/mobile.png`, `.ui-check/reveal.png`.


## Cloudflare

Build command: `node scripts/build.mjs`. Output directory: `dist`. Không cần cài dependencies để build. `_headers` cung cấp security headers và yêu cầu trình duyệt kiểm tra lại JS/CSS mỗi lần tải để nhận nội dung mới.

Nhánh Thần Thoại thường xuất hiện với tỷ lệ 0,5%, sau đó có 50% lệch Huyền Thoại. Tỷ lệ cuối cùng: 0,25% / 4,75% / 15% / 35% / 45%. Bảo hiểm lượt 10 và link cố định là ngoại lệ. Tín hiệu sớm (1% Thần Thoại, 4% Huyền Thoại) chỉ là hiệu ứng dự báo, không thay đổi kết quả. Kết quả chỉ được lưu sau chuỗi hé lộ.

SFX là chuỗi âm tổng hợp riêng, không phải bản ghi âm gốc. Thần Thoại mới phải có motif và score riêng; `node scripts/validate.mjs` kiểm tra điều này trước build. VFX dùng Modern Web Guidance và tôn trọng chế độ giảm chuyển động.


## Media Thần Thoại

27 meme Thần Thoại sử dụng ảnh preview video YouTube, giải thích tiếng Việt và player nhúng chỉ được tạo khi bấm xem. Metadata (tên video và kênh) được kiểm tra bằng YouTube oEmbed ngày 2026-12-03, lưu tại `js/meme-media.js`. Clip là video minh họa/bản đăng nguồn, không khẳng định mọi clip đều là bản đăng đầu tiên; Ricardo dùng video giải thích, Shrek dùng trailer.

Không tải lại hoặc đóng gói bản sao video/âm thanh. Preview và player phụ thuộc YouTube, có thể bị chặn nhúng hoặc giới hạn khu vực; luôn có liên kết mở tại nguồn và Canvas dự phòng khi ảnh lỗi. Âm thanh clip điều chỉnh trong player; tắt tiếng/đổi âm lượng/tạm dừng hiệu ứng của app sẽ đóng clip. SFX mở rương vẫn là âm tổng hợp riêng. Các nhóm ngoài Thần Thoại hiện tiếp tục dùng Canvas/emoji.
