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


## Media cho toàn bộ bộ sưu tập

Toàn bộ 168 meme có preview và giải thích tiếng Việt trong `js/meme-media.js`: 167 clip nguồn/minh họa trên YouTube và một video vòng lặp 99% do Memevault tự tạo. Tên video, kênh và thumbnail của các nguồn bổ sung được kiểm tra ngày 2026-12-03. Clip minh họa hoặc giải thích không nhất thiết là bản đăng đầu tiên; meme ảnh dùng video giới thiệu hoặc biến thể có liên quan.

Video tự phát khi mở/xem thẻ, chỉ có một player hiện hành; chưa tải player khi người dùng chưa mở thẻ. Có checkbox bật/tắt tự phát, lưu trên trình duyệt. Chế độ giảm chuyển động hoặc nút tạm dừng hiệu ứng sẽ không tự phát video. Khi trình duyệt chặn tự phát có tiếng, YouTube player thử lại tắt tiếng và hiện hướng dẫn; người dùng vẫn có thể bấm Play hoặc bật tiếng trong player. Đổi thẻ, đóng clip, tắt tiếng, chỉnh âm lượng hoặc rời tab đều dừng player hiện tại.

Không đóng gói bản sao video/âm thanh YouTube. Thumbnail và player phụ thuộc nguồn, có thể bị chặn nhúng hoặc giới hạn khu vực. Luôn có liên kết mở nguồn và Canvas dự phòng khi ảnh lỗi. `assets/memes/loading.webm` cùng poster SVG là minh họa gốc của dự án.

Kiểm tra: scripts/validate.mjs bảo đảm mọi thẻ có media và context. `.ui-check/check.cjs` kiểm tra luồng chơi; `.ui-check/autoplay.cjs` kiểm tra autoplay, âm lượng, mô phỏng chặn tự phát, lỗi player, dọn player, lưu tùy chọn, reduced motion và video local. Player bên ngoài được mock trong kiểm tra tự động; kiểm tra website thật bổ sung cho luồng phát video.


## Đoạn meme ngắn và âm hiệu tức thì

Chọn thẻ phát âm hiệu ngắn ngay lập tức; Rickroll, Coffin Dance và các thẻ gốc dùng lại score trong AudioEngine như bản cũ. Nút Nghe lại âm hiệu luôn có sẵn. Chỉ sau 1,9 giây mới phát video tự động, tránh player làm mất âm hiệu. Meme ảnh hoặc clip phân tích nguồn gốc giữ ảnh tĩnh cùng âm hiệu, vẫn có nút xem đoạn video nếu muốn.

Mỗi media có clip.start / clip.end, giới hạn tối đa 15 giây (phần lớn 8 giây). Rickroll dùng 43–55s, Epic Sax Guy 42–54s, Crab Rave 60–72s; Emotional Damage đã đổi sang nguồn 6 giây. Trình phát truyền start/end và theo dõi vị trí bằng API để dừng, bỏ player khi đến cuối đoạn, không tự lặp. Mốc cho các clip khác có thể điều chỉnh riêng trong js/meme-media.js; mốc mặc định là phần đầu 8 giây, chưa được xem duyệt thủ công toàn bộ. Liên kết nguồn vẫn mở bản đầy đủ.
