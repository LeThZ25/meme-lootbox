import { EXTRA_MEMES } from "./memes-extra.js";
export const RARITY_CONFIG = {
  mythic: {
    label: "★★★ THẦN THOẠI",
    color: "#ec4899",
    weight: 0.5
  },
  legendary: {
    label: "★★ HUYỀN THOẠI",
    color: "#f59e0b",
    weight: 4.5
  },
  epic: {
    label: "★ SỬ THI",
    color: "#a855f7",
    weight: 15
  },
  rare: {
    label: "◆ HIẾM",
    color: "#3b82f6",
    weight: 35
  },
  common: {
    label: "● THƯỜNG",
    color: "#94a3b8",
    weight: 45
  }
};

/**
 * Danh sách 24 Meme kinh điển.
 * - Trường `scene`: Key hiệu ứng động 60fps trên Canvas (luôn hoạt động, không bao giờ lỗi ảnh đen).
 * - Trường `customGif`: Nếu bạn bỏ file .gif/.mp4 vào thư mục `assets/memes/` và điền đường dẫn vào đây,
 *   hệ thống sẽ ưu tiên hiển thị file của bạn.
 */
export const MEMES = [
  // === 3 THẦN THOẠI (MYTHIC) ===
  {
    id: "rick",
    num: 1,
    rarity: "mythic",
    emoji: "🕺",
    title: "Rick Astley — Never Gonna Give You Up",
    desc: "Giải Độc Đắc 0.5%! Huyền thoại không bao giờ bỏ rơi bạn, không bao giờ làm bạn thất vọng.",
    scene: "rick",
    sound: "rick",
    customGif: "",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  {
    id: "coffin",
    num: 2,
    rarity: "mythic",
    emoji: "⚰️",
    title: "Astronomia — Biệt Đội Khiêng Hòm",
    desc: "Giai điệu huyền thoại vang lên mỗi khi bạn lỡ mở trang web này trước mặt sếp hoặc giảng viên.",
    scene: "coffin",
    sound: "coffin",
    customGif: "",
    url: "https://www.youtube.com/watch?v=j9V78UbdzWI"
  },
  {
    id: "gigachad",
    num: 3,
    rarity: "mythic",
    emoji: "🗿",
    title: "GIGACHAD Tối Thượng",
    desc: "Khí chất ngút trời. Từ giây phút này mọi lời bạn nói ra đều tự động trở thành chân lý.",
    scene: "gigachad",
    sound: "gigachad",
    customGif: "",
    url: "https://www.youtube.com/watch?v=OVh0b-DR14M"
  },

  // === 5 HUYỀN THOẠI (LEGENDARY) ===
  {
    id: "emotional",
    num: 4,
    rarity: "legendary",
    emoji: "🩴",
    title: "EMOTIONAL DAMAGE!",
    desc: "Sát thương tinh thần chí mạng +9999! Chiếc dép tổ ong bay thẳng vào sự tò mò của bạn.",
    scene: "emotional",
    sound: "emotional",
    customGif: "",
    url: "https://www.youtube.com/watch?v=i1ojUmdF42U"
  },
  {
    id: "tobecontinued",
    num: 5,
    rarity: "legendary",
    emoji: "➡️",
    title: "To Be Continued... (JoJo)",
    desc: "Khoảnh khắc đứng hình ngay trước khi sự thật phũ phàng ập tới.",
    scene: "tobecontinued",
    sound: "jojo",
    customGif: "",
    url: "https://www.youtube.com/watch?v=uwY84Fg4NsM"
  },
  {
    id: "weide",
    num: 6,
    rarity: "legendary",
    emoji: "🎬",
    title: "Directed by Robert B. Weide",
    desc: "Nhạc chạy chữ kết phim tự động vang lên khi bạn nhận ra mình vừa bị lừa.",
    scene: "weide",
    sound: "weide",
    customGif: "",
    url: "https://www.youtube.com/watch?v=CdqMZ_s7Y6k"
  },
  {
    id: "concaidit",
    num: 7,
    rarity: "legendary",
    emoji: "🪢",
    title: "Còn Cái Nịt (Tiến Bịp)",
    desc: "Bạn kỳ vọng rương chứa 100 triệu? Xin chúc mừng, bên trong chỉ còn đúng cái nịt!",
    scene: "concaidit",
    sound: "boing",
    customGif: "",
    url: "https://www.youtube.com/results?search_query=con+cai+nit+tien+bip"
  },
  {
    id: "colam",
    num: 8,
    rarity: "legendary",
    emoji: "🍚",
    title: "Có Làm Thì Mới Có Ăn",
    desc: "Không làm mà đòi có ăn quà từ rương miễn phí thì chỉ có ăn... meme thôi nhé!",
    scene: "colam",
    sound: "fanfare",
    customGif: "",
    url: "https://www.youtube.com/results?search_query=co+lam+thi+moi+co+an"
  },

  // === 6 SỬ THI (EPIC) ===
  {
    id: "maxwell",
    num: 9,
    rarity: "epic",
    emoji: "🐱",
    title: "Mèo Maxwell Xoay 360°",
    desc: "Tâm trí trống rỗng, chỉ còn chú mèo đen trắng xoay vòng trên đĩa nhạc.",
    scene: "maxwell",
    sound: "maxwell",
    customGif: "",
    url: "https://www.youtube.com/watch?v=NUYvbT6vTPs"
  },
  {
    id: "nyan",
    num: 10,
    rarity: "epic",
    emoji: "🌈",
    title: "Nyan Cat Cầu Vồng",
    desc: "Chú mèo bánh quy bay xuyên dải ngân hà để lại vệt cầu vồng bất tận.",
    scene: "nyan",
    sound: "nyan",
    customGif: "",
    url: "https://www.youtube.com/watch?v=2yJgwwDcgV8"
  },
  {
    id: "bonk",
    num: 11,
    rarity: "epic",
    emoji: "🏏",
    title: "Cheems BONK!",
    desc: "Cảnh cáo một gậy vào đầu vì tội thấy link lạ là bấm bất chấp không suy nghĩ.",
    scene: "bonk",
    sound: "bonk",
    customGif: "",
    url: "https://www.youtube.com/watch?v=W931nTCAP7I"
  },
  {
    id: "xp_error",
    num: 12,
    rarity: "epic",
    emoji: "🪟",
    title: "Windows XP Lỗi Hệ Thống",
    desc: "NhanPham.exe has encountered a problem and needs to close.",
    scene: "xp_error",
    sound: "xp",
    customGif: "",
    url: "https://www.youtube.com/watch?v=0lhhrUuw2N8"
  },
  {
    id: "stonks",
    num: 13,
    rarity: "epic",
    emoji: "📈",
    title: "STONKS Đỉnh Nóc Kịch Trần",
    desc: "Đầu tư 0 đồng mở rương miễn phí, thu về 100% tiếng cười. Lãi đậm!",
    scene: "stonks",
    sound: "coin",
    customGif: "",
    url: "https://www.youtube.com/results?search_query=stonks+meme"
  },
  {
    id: "toctruong",
    num: 14,
    rarity: "epic",
    emoji: "🐍",
    title: "Tộc Trưởng Lươn Chúa",
    desc: "Độ uy tín của người gửi link cho bạn đạt cấp độ lươn thượng thừa.",
    scene: "toctruong",
    sound: "chime",
    customGif: "",
    url: "https://www.youtube.com/results?search_query=do+mixi+meme"
  },

  // === 5 HIẾM (RARE) ===
  {
    id: "pikachu",
    num: 15,
    rarity: "rare",
    emoji: "⚡",
    title: "Surprised Pikachu",
    desc: "Gương mặt ngỡ ngàng của bạn khi nhận ra cái rương này chẳng có kim cương nào.",
    scene: "pikachu",
    sound: "zap",
    customGif: "",
    url: "https://www.youtube.com/watch?v=cOEbc72017k"
  },
  {
    id: "galaxy_brain",
    num: 16,
    rarity: "rare",
    emoji: "🧠",
    title: "Não Vũ Trụ (Galaxy Brain)",
    desc: "Trí tuệ 200 IQ khai mở sau khi đập đủ 5 lớp phong ấn.",
    scene: "galaxy_brain",
    sound: "cosmic",
    customGif: "",
    url: "https://www.youtube.com/results?search_query=galaxy+brain+meme"
  },
  {
    id: "woman_cat",
    num: 17,
    rarity: "rare",
    emoji: "🥗",
    title: "Chị Đẹp Chỉ Tay vs Mèo Ngơ Ngác",
    desc: "Bên trái: Bạn đang chất vấn đứa gửi link. Bên phải: Nó ngồi cười tỉnh bơ.",
    scene: "woman_cat",
    sound: "drama",
    customGif: "",
    url: "https://www.youtube.com/results?search_query=woman+yelling+at+cat+meme"
  },
  {
    id: "drake",
    num: 18,
    rarity: "rare",
    emoji: "👉",
    title: "Drake Lựa Chọn Chân Ái",
    desc: "Làm việc nghiêm túc? Không. Ngồi quay hòm gacha meme cả buổi? Chuẩn bài!",
    scene: "drake",
    sound: "pop",
    customGif: "",
    url: "https://www.youtube.com/results?search_query=drake+hotline+bling+meme"
  },
  {
    id: "kermit",
    num: 19,
    rarity: "rare",
    emoji: "☕",
    title: "Ếch Kermit Uống Trà Ngồi Hóng",
    desc: "Bị troll cũng vui mà, nhưng đó không phải chuyện của mình... *húp trà*",
    scene: "kermit",
    sound: "sip",
    customGif: "",
    url: "https://www.youtube.com/results?search_query=kermit+sipping+tea+meme"
  },

  // === 5 THƯỜNG (COMMON) ===
  {
    id: "this_is_fine",
    num: 20,
    rarity: "common",
    emoji: "🔥",
    title: "This Is Fine",
    desc: "Deadline đang cháy rực phía sau nhưng bạn vẫn bình tĩnh mở thêm rương nữa.",
    scene: "this_is_fine",
    sound: "ding",
    customGif: "",
    url: "https://www.youtube.com/watch?v=0oBx7Jg4m-o"
  },
  {
    id: "sad_cat",
    num: 21,
    rarity: "common",
    emoji: "😿",
    title: "Mèo Khóc Giơ Ngón Cái",
    desc: "Nước mắt rơi nhưng tay vẫn giơ like: 'Mình ổn, web hay lắm bạn ơi!'",
    scene: "sad_cat",
    sound: "sad",
    customGif: "",
    url: "https://www.youtube.com/results?search_query=crying+cat+thumbs+up"
  },
  {
    id: "doge",
    num: 22,
    rarity: "common",
    emoji: "🐕",
    title: "Doge Much Wow",
    desc: "Such gacha. Very mystery. Much troll. Wow!",
    scene: "doge",
    sound: "blip",
    customGif: "",
    url: "https://www.youtube.com/results?search_query=doge+meme"
  },
  {
    id: "pablo",
    num: 23,
    rarity: "common",
    emoji: "🧍",
    title: "Pablo Escobar Đứng Chờ",
    desc: "Đứng trầm ngâm bên hồ bơi trống vắng tự hỏi sao mình lại tin lời bạn bè.",
    scene: "pablo",
    sound: "sad",
    customGif: "",
    url: "https://www.youtube.com/results?search_query=pablo+escobar+waiting+meme"
  },
  {
    id: "loading_99",
    num: 24,
    rarity: "common",
    emoji: "⏳",
    title: "Tải Quà Thật 99.9% Vĩnh Viễn",
    desc: "Phần thưởng 100 triệu đang tải ở mức 99.9%... vui lòng chờ đến kiếp sau.",
    scene: "loading_99",
    sound: "tick",
    customGif: "",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  }
  ,...EXTRA_MEMES
];
