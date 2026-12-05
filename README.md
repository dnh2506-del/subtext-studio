<div align="center">
  <h1>📡 Subtext Studio — Threads Autopilot</h1>
  <p>
    <strong>Bot săn tin kinh doanh & giải mã chiến lược Marketing tự động mỗi sáng</strong><br/>
    Cloudflare Workers · Cloudflare KV · Google Apps Script · Gemini API · Threads API · Telegram
  </p>

  <p>
    <a href="https://www.threads.net/@haehaehae.1">
      <img src="https://img.shields.io/badge/Threads-%40haehaehae.1-000000?style=flat-square&logo=threads" alt="Threads" />
    </a>
    <img src="https://img.shields.io/badge/Runtime-Cloudflare%20Workers-F38020?style=flat-square&logo=cloudflare" alt="Cloudflare Workers" />
    <img src="https://img.shields.io/badge/AI-Gemini%20API-8E75B2?style=flat-square" alt="Gemini AI" />
  </p>
</div>

---

### ⚙️ Kiến trúc hoạt động (Zero-Server, 0đ/tháng)

1. **Săn tin đa nguồn (08:30 sáng mỗi ngày):** Cloudflare Cron Trigger đánh thức `worker.js`, xoay vòng lấy tin mới từ 5 nguồn RSS Kinh doanh / Marketing / Công nghệ và lọc trùng với lịch sử trên Google Sheets.
2. **Đọc bài gốc & Giải mã bằng AI:** Google Apps Script (`apps-script.gs`) tải nội dung chi tiết bài báo gốc và gọi **Gemini API** (Structured JSON Output) kèm bộ lọc **Brand Safety 2 lớp** để viết chuỗi nội dung gồm Hook, Giải mã case study thật và Câu hỏi thảo luận.
3. **Duyệt 1 chạm qua Telegram (Idempotency Lock):** Bản nháp được lưu vào **Cloudflare KV** (tự hủy sau 24h) và gửi qua Telegram kèm nút `[✅ Đăng lên Threads]`, `[🔄 Đổi bài khác]`, `[❌ Bỏ]`.
4. **Xuất bản & Tự gia hạn Token:** Khi bấm duyệt, Worker đăng chuỗi bài nối đuôi qua **Threads Graph API**, tự động gia hạn Long-Lived Token sau mỗi 35 ngày và ghi nhật ký vào Google Sheets.
