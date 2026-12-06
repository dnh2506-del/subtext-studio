<div align="center">

# 📡 Subtext Studio — Threads Content Autopilot

**Bot Telegram 5 chế độ tự động hóa sản xuất, đăng bài & trực bình luận Threads**  
Cloudflare Workers · Cloudflare KV · Gemini & Groq AI · Google Apps Script · Threads Graph API

<p align="center">
  <a href="https://www.threads.net/@haehaehae.1"><img src="https://img.shields.io/badge/Threads-@haehaehae.1-000000?style=flat-square&logo=threads" alt="Threads" /></a>
  <a href="https://workers.cloudflare.com/"><img src="https://img.shields.io/badge/Runtime-Cloudflare%20Workers-F38020?style=flat-square&logo=cloudflare" alt="Cloudflare Workers" /></a>
  <a href="https://aistudio.google.com/"><img src="https://img.shields.io/badge/AI-Gemini%20%2B%20Groq-6E56CF?style=flat-square" alt="Gemini + Groq" /></a>
</p>

</div>

---

## ✨ 5 Chế độ vận hành qua Telegram

- **`/viet`** *(Auto 08:30 sáng + thủ công)* — Quét RSS báo kinh doanh/công nghệ, cào nội dung gốc, lọc an toàn thương hiệu và giải mã góc nhìn Marketing thành chuỗi 2–3 mảnh Threads.
- **`/tip`** — Tạo mẹo thực chiến AI, công cụ web hay, UI/UX, Marketing & Excel/Sheets theo cơ chế lai **70% kho chủ đề chọn lọc + 30% AI tự sáng tạo** (lọc trùng qua Google Sheets).
- **`/meme`** — Tự chọn ảnh xoay vòng chống lặp từ kho `memes/` trên GitHub (cache qua Cloudflare KV + `/syncmeme`) và viết caption hài hước/gây tranh luận nhẹ theo gu Gen Z.
- **`/remix [nội dung]`** — Giải mã cấu trúc bài Threads viral mẫu, viết lại phiên bản mới phù hợp bối cảnh Việt Nam và tự động ghép ảnh meme hợp cảm xúc (hỗ trợ cờ `[ảnh]` / `[ko ảnh]`).
- **`/cmt`** *(Auto mỗi 30 phút + thủ công)* — Tự quét bình luận mới trên các bài Threads gần nhất và gửi 3 gợi ý trả lời tự nhiên về Telegram để duyệt đăng 1 chạm.

## ⚙️ Kiến trúc kỹ thuật (Zero-Server, 0đ/tháng)

1. **Điều phối & Chống Timeout (`worker.js`):** Xử lý Webhook Telegram, lưu nháp có khóa chống bấm đúp & trạng thái bình luận đã xử lý vào **Cloudflare KV**, cache danh sách ảnh meme (hỗ trợ `GITHUB_TOKEN`) và tự động fallback sang **Groq (`openai/gpt-oss-120b`)** trực tiếp nếu Apps Script/Gemini quá tải quá 16 giây.
2. **Proxy & Xuất bản (`apps-script.gs`):** Đọc toàn văn bài báo (`UrlFetchApp`), điều phối chuỗi AI (`gemini-4-hydrogen` → `gemini-3.6-flash` → `openai/gpt-oss-120b`), đăng ảnh meme lên Threads và ghi nhật ký vào **Google Sheets**.
3. **Duyệt 1 chạm & Tự gia hạn Token:** Bấm `[✅ Đăng lên Threads]`, `[🔄 Viết lại]`, `[❌ Bỏ]` hoặc chọn câu trả lời `[💬 Gửi 1/2/3]` ngay trên Telegram; tự động làm mới Threads Long-Lived Token mỗi 35 ngày.
