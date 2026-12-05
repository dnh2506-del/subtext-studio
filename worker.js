const BLOCKED_KEYWORDS = [
  "tai nạn", "tử vong", "án mạng", "giết", "khởi tố", "bắt tạm giam",
  "tù chung thân", "ma túy", "cờ bạc", "chiến tranh", "biểu tình", "bạo lực",
  "cờ thi đua", "kỷ niệm", "huân chương", "trao tặng", "đầu tư công",
  "giải ngân", "quốc hội", "hội nghị", "thủ tướng", "bộ trưởng"
];

const NEWS_SOURCES = [
  "https://www.bing.com/news/search?q=chien+luoc+thuong+hieu+marketing+viet+nam&format=rss&mkt=vi-VN",
  "https://www.bing.com/news/search?q=hanh+vi+tieu+dung+ban+le+f%26b+shopee+tiktok&format=rss&mkt=vi-VN",
  "https://www.bing.com/news/search?q=site:cafebiz.vn+thuong+hieu+kinh+doanh&format=rss&mkt=vi-VN",
  "https://www.bing.com/news/search?q=startup+cong+nghe+ai+san+pham+moi&format=rss&mkt=vi-VN",
  "https://tuoitre.vn/rss/nhip-song-so.rss"
];

const TIP_TOPICS = [
  // 1. Tính năng AI mới (ChatGPT / Claude / Gemini / NotebookLM)
  "Cách dùng Project (ChatGPT/Claude) hoặc Gem (Gemini) để AI nhớ sẵn gu viết thay vì giải thích lại từ đầu",
  "Dùng NotebookLM biến cả đống PDF/tài liệu dày cộp thành bản tóm tắt hoặc podcast nghe hiểu trong 5 phút",
  "Mẹo dùng Deep Research trên Gemini/ChatGPT để tự tổng hợp báo cáo thị trường có nguồn rõ ràng thay vì tự mò Google",
  "Cách bật Canvas / Artifacts để sửa từng đoạn văn hoặc làm slide/web mini trực tiếp cùng AI mà không cần copy đi copy lại",
  "Mẹo viết Prompt 3 phần (Vai trò + Bối cảnh + Điều cấm) giúp AI viết tự nhiên như người thật, hết mùi máy",
  "So sánh thực tế: Viết tiếng Việt tự nhiên chọn Gemini/Claude, còn phân tích logic/code nặng thì đẩy qua ChatGPT/Grok",
  "Mới phát hiện Perplexity AI tìm kiếm thông tin có trích nguồn chuẩn đét, thay thế Google mỗi khi cần tra cứu số liệu nhanh",
  "Dùng Cursor hoặc Windsurf để gõ tiếng Việt là AI tự viết nguyên trang web/app chạy được dù không biết dòng code nào",
  "Mẹo kết hợp 2 con AI cùng lúc: Dùng con này lên dàn ý & bắt lỗi, ném sang con kia viết lại cho tự nhiên như người thật",
  "Dùng Gamma AI hoặc Napkin AI biến đoạn văn bản khô khan thành slide thuyết trình và biểu đồ đẹp lung linh trong 30 giây",
  "So sánh nhanh: Lúc nào nên dùng bản AI miễn phí nhanh gọn, lúc nào đáng bỏ tiền nâng cấp bản Pro để đỡ tốn cả buổi sửa lại",

  // 2. Web / App miễn phí cực hữu ích
  "Web miễn phí nén ảnh (TinyPNG / Squoosh) giúp ảnh nhẹ đi 80% mà vẫn nét căng, up web hay gửi khách không bị vỡ",
  "Dùng Photopea (Photoshop chạy thẳng trên trình duyệt miễn phí) để sửa nhanh file PSD/ảnh mà máy không cần cài app nặng",
  "Web Excalidraw vẽ sơ đồ, mindmap, luồng làm việc kiểu viết tay cực đẹp và miễn phí để thuyết trình với sếp/khách",
  "Mẹo dùng Remove.bg hoặc Canva tách nền ảnh sản phẩm trong 3 giây cho người không biết Photoshop",
  "Dùng Loom hoặc quay màn hình gửi link giải thích feedback cho đồng nghiệp/khách hàng thay vì gõ 1000 chữ cãi nhau qua tin nhắn",

  // 3. UI/UX & Thiết kế dễ hiểu cho dân không chuyên
  "Mẹo chừa khoảng trắng (breathing room) trên slide/banner để thiết kế tự nhiên nhìn sang hẳn dù không biết phối màu phức tạp",
  "Quy tắc chọn tối đa 2 font chữ trên 1 thiết kế (1 font tiêu đề nổi + 1 font nội dung dễ đọc) để khỏi bị rối mắt",
  "Cách kiểm tra ảnh thiết kế xem chữ có bị bé quá hay chìm màu trên màn hình điện thoại bằng cách thu nhỏ 25% hoặc mở thử trên phone",
  "Mẹo đặt nút bấm/thông tin quan trọng ở vùng ngón tay cái dễ chạm nhất khi làm ảnh hoặc trang bán hàng cho người xem điện thoại",

  // 4. Marketing & Content thực chiến
  "Cách phân tích quảng cáo của đối thủ miễn phí bằng Meta Ad Library để xem bài nào họ chạy lâu nhất (chứng tỏ ra đơn)",
  "Cách viết 2 dòng đầu (Hook) đánh thẳng vào nỗi đau hoặc sự tò mò để giữ chân người lướt Threads không kéo qua",
  "Mẹo đặt câu hỏi mở gợi chuyện cuối bài để kéo bình luận tự nhiên mà không bị sượng kiểu khảo sát",
  "Cách tái sử dụng 1 bài viết dài thành 3 bài ngắn hoặc infographic đăng nhiều kênh cho đỡ tốn chất xám",
  "Cách gắn UTM link gọn gàng để biết chính xác đơn hàng đến từ Threads, Facebook hay Zalo",

  // 5. Công cụ ngách cực xịn cho Marketer & Content
  "Dùng web Social Lens (sociallens.co.in) để bóc tách chiến lược nội dung, hook và tuyến bài của kênh đối thủ trên Facebook/TikTok chỉ trong 5 phút",
  "Dùng tiện ích Sort Feed (hoặc IG Exporter) trên Chrome để lọc ra ngay top bài viết nhiều tim/comment nhất của bất kỳ kênh TikTok, Reels hay Facebook nào",
  "Dùng web AnswerThePublic hoặc AlsoAsked gõ 1 từ khóa để xem hàng trăm câu hỏi thật mà khách hàng đang tìm kiếm trên Google mỗi ngày",
  "Dùng TikTok Creative Center (Top Ads) lọc theo ngành hàng Việt Nam để soi kịch bản video quảng cáo nào đang thắng lớn và giữ chân người xem tốt nhất",
  "Dùng web Pinpoint (của Google Journalist Studio) tải lên hàng chục file ghi âm phỏng vấn hoặc PDF để AI tự lọc từ khóa và trích xuất ý chính cực nhanh",
  "Dùng web Goblin.tools (Magic ToDo) gõ 1 việc lớn đang lười làm để AI tự bẻ nhỏ thành từng bước siêu dễ làm cho người hay trì hoãn",
  "Dùng web Squoosh.app (chính chủ Google) kéo thanh trượt nén ảnh nhẹ đi 80% nhưng soi kính lúp vẫn nét căng, đăng web hay Facebook không bị mờ",
  "Dùng web Napkin.ai dán đoạn chữ khô khan vào để AI tự vẽ thành sơ đồ, infographic minh họa đẹp mắt trong 10 giây cho slide hoặc bài đăng",

  // 6. Excel / Google Sheets & Văn phòng thông minh
  "Mẹo dùng Google Sheets / Excel lọc trùng, tách họ tên và làm sạch danh sách khách hàng chỉ bằng vài cú click",
  "Dùng Ctrl + Shift + V (dán không định dạng) để copy chữ từ web/AI vào Word/Docs không bị dính nền xám hay lệch font",
  "Cách dùng Data Validation (tạo menu thả xuống) trong Google Sheets để cả team nhập dữ liệu chuẩn 100%, không sai chính tả",
  "Mẹo dùng phím tắt Windows + V (lịch sử copy) để dán lại 10 đoạn text vừa copy trước đó mà không cần quay lại copy lần nữa",
  "Cách dùng AI tóm tắt hàng trăm dòng feedback khách hàng thành bảng Top 3 điều khách khen và Top 3 điều cần sửa ngay"
];

const GENZ_EXPRESSION_GUIDE = `GU BIỂU CẢM LINH HOẠT THEO TÂM TRẠNG TỪNG BÀI (Không ép khuôn cứng nhắc: có bài tỉnh bơ/mỉa mai lạnh lùng thì KHÔNG cần dùng tí teencode/emoji nào; nhưng gặp bài đúng lúc cao trào, cạn lời hoặc tự vả cực mạnh thì thoải mái bung xõa, xả nguyên chuỗi như "🤡🤡🤡🤡🤡" hay biến tấu chữ cho đã; các danh sách dưới chỉ là gợi ý mẫu, hãy tự do sáng tạo thêm từ tương tự):
- Viết tắt & tiếng lóng Gen Z:
  + Xưng hô / công việc: mkt (marketing), ae (anh em), sếp, deadline, KPI, content, ads, deal, OT, brief, feedback, rồi (rr), vậy (v hoặc z), được (đc), không (ko hoặc hog...), cũng (cx)...
  + Cảm thán / khen chê đời thường: hay phết, ngon phết, đỉnh phết, đỉnh nóc kịch trần, ultr (u là trời), jztr (gì vậy trời), cljz, clm (tiếng lóng cảm thán mạnh kiểu Gen Z lúc sốc, bất lực hoặc bực mình hài hước — dùng đúng ngữ cảnh đời thường, không công kích cá nhân), ảo vãi chưởng, ảo vãi đái (dùng kiểu cảm thán vui vẻ khi quá bất ngờ, tiết chế cho duyên), vãi chưởng, khum (không), xịt keo, sang chấn tâm lý, xu cà na, cứu bé, tàng hình, cuti...
- Nhịp điệu gõ phím & biến tấu chữ cái (dùng đúng lúc cao trào hoặc mỉa mai):
  + Kéo dài nguyên âm cuối từ khi cảm xúc dâng trào, bất lực hoặc than thở (ví dụ: "thế nàyyyyyy", "trờiiii", "mệt quáaaa", "cứu vớiiii", "ngủ điiii")...
  + VIẾT HOA TOÀN BỘ cụm từ chốt để tạo cảm giác gào thét, giật gân, bất lực tột độ (ví dụ: "CỨU TÔIIII", "QUÁ ĐỈNH RỒI", "KHÔNG THỂ TIN NỔI")...
  + Chữ hoa thường xen kẽ (spongebob case) để nhại lại lời người khác hoặc mỉa mai xéo xắt (ví dụ: "Ảo tHậT ĐấY 🤗🤗", "nÀy Dễ mÀ eM lÀm 5 pHúT xOnG")...
  + Dấu câu biểu cảm: =)), :)), :v, -.-, T.T, huhu, kk, omg, ủa, alo, hoặc chèn "(?)" / "(???)" để tạo cảm giác ngơ ngác, tự hỏi bản thân hoặc mỉa mai nhẹ...
- Emoji đúng chất Threads (dùng 1 cái hoặc lặp nhiều cái liên tiếp như 🤡🤡🤡🤡🤡 nếu đúng mạch cảm xúc): 🤡 (tự vả/làm hề), 🙂 (bằng mặt không bằng lòng), 🙃 (bất lực châm biếm), 💅 (chanh sả), 🐸/🍿 (hóng biến), 🗿 (xịt keo), 💀 (cười chết/sốc), 🫠 (tan chảy/sượng), 🧎 (xin thua), 😭 (cười ra nước mắt/khóc ròng), 🥺/🥹 (năn nỉ/tủi thân), 🙏 (xin đấy), 🫡 (rõ thưa sếp), ✨ (mỉa mai kiểu ✨ nghèo ✨), 🤗...`;

const MEME_REPO_API = "https://api.github.com/repos/dnh2506-del/subtext-studio/contents/memes";
const MEME_RAW_BASE = "https://raw.githubusercontent.com/dnh2506-del/subtext-studio/main/memes/";
const THREADS_PROFILE_URL = "https://www.threads.net/@haehaehae.1";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/setup") {
      const webhookUrl = `${url.origin}/`;
      const whRes = await fetch(
        `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/setWebhook?url=${encodeURIComponent(webhookUrl)}&drop_pending_updates=true`
      ).then((r) => r.json());

      const commands = [
        { command: "viet", description: "Săn tin tức & giải mã chiến lược" },
        { command: "tip", description: "Viết mẹo thực chiến AI / Tech / Văn phòng" },
        { command: "meme", description: "Viết câu tào lao + chọn ảnh meme" },
        { command: "remix", description: "Xào lại bài viral: /remix nội dung mẫu" },
        { command: "syncmeme", description: "Cập nhật danh sách ảnh meme mới từ GitHub" },
        { command: "help", description: "Xem hướng dẫn các chế độ" }
      ];
      const menuRes = await fetch(
        `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/setMyCommands`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ commands })
        }
      ).then((r) => r.json());

      return new Response(JSON.stringify({ webhook: whRes, menu: menuRes }, null, 2), {
        headers: { "Content-Type": "application/json; charset=utf-8" }
      });
    }

    if (request.method === "GET" && url.pathname === "/test-draft") {
      return new Response("Hãy nhắn /viet, /tip, /meme hoặc /remix trên Telegram!", { status: 200 });
    }

    if (request.method === "POST") {
      try {
        const update = await request.json();

        if (update.message?.text) {
          const chatId = String(update.message.chat.id);
          if (chatId === String(env.MY_CHAT_ID)) {
            const rawText = update.message.text.trim();
            const spaceIdx = rawText.indexOf(" ");
            const cmd = (spaceIdx === -1 ? rawText : rawText.slice(0, spaceIdx)).toLowerCase().split("@")[0];
            const arg = (spaceIdx === -1 ? "" : rawText.slice(spaceIdx + 1)).trim();

            if (cmd === "/viet" || cmd === "/tao") {
              ctx.waitUntil(createAndSendDraft(env));
            } else if (cmd === "/tip") {
              ctx.waitUntil(createTipDraft(env));
            } else if (cmd === "/meme") {
              ctx.waitUntil(createMemeDraft(env));
            } else if (cmd === "/syncmeme") {
              ctx.waitUntil(syncMemeCache(env));
            } else if (cmd === "/remix") {
              if (!arg) {
                ctx.waitUntil(sendTelegram(env, "✨ Copy nội dung bài Threads viral dán ngay sau lệnh nhé, ví dụ:\n<code>/remix Làm marketing mà...</code>"));
              } else {
                ctx.waitUntil(createRemixDraft(env, arg));
              }
            } else if (cmd === "/help" || cmd === "/start") {
              ctx.waitUntil(sendTelegram(
                env,
                "📡 <b>SUBTEXT STUDIO — 4 CHẾ ĐỘ</b>\n\n" +
                "• <b>/viet</b> — Săn tin nóng & giải mã chiến lược\n" +
                "• <b>/tip</b> — Mẹo AI / Tech / Văn phòng dễ hiểu\n" +
                "• <b>/meme</b> — Câu tào lao công sở + ảnh meme\n" +
                "• <b>/remix [nội dung]</b> — Xào lại cấu trúc bài viral\n" +
                "• <b>/syncmeme</b> — Làm mới kho ảnh meme từ GitHub"
              ));
            }
          }
          return new Response("ok", { status: 200 });
        }

        if (update.callback_query) {
          const cq = update.callback_query;
          const chatId = String(cq.message?.chat?.id || "");
          if (chatId !== String(env.MY_CHAT_ID)) return new Response("ok", { status: 200 });

          const [action, draftId] = String(cq.data || "").split(":");
          const msgId = cq.message.message_id;
          if (!draftId) return new Response("ok", { status: 200 });

          const kvKey = `draft:${draftId}`;
          const draft = await env.STATE_KV.get(kvKey, "json");
          if (!draft) {
            ctx.waitUntil(answerCallback(env, cq.id, "Bản nháp đã hết hạn (quá 24h)."));
            return new Response("ok", { status: 200 });
          }

          if (action === "approve") {
            if (draft.status === "publishing" || draft.status === "published") {
              ctx.waitUntil(answerCallback(env, cq.id, "Bài này đang được đăng rồi!"));
              return new Response("ok", { status: 200 });
            }
            draft.status = "publishing";
            await env.STATE_KV.put(kvKey, JSON.stringify(draft), { expirationTtl: 86400 });
            await answerCallback(env, cq.id, "Đang đăng lên Threads...");
            await editInlineButtons(env, chatId, msgId, [[{ text: "⏳ Đang đăng lên Threads...", callback_data: "noop" }]]);
            ctx.waitUntil(publishDraft(env, kvKey, draft, chatId, msgId));
          } else if (action === "rewrite") {
            if (draft.status === "rewriting" || draft.status === "publishing") {
              ctx.waitUntil(answerCallback(env, cq.id, "Đang xử lý rồi..."));
              return new Response("ok", { status: 200 });
            }
            draft.status = "rewriting";
            await env.STATE_KV.put(kvKey, JSON.stringify(draft), { expirationTtl: 86400 });
            await answerCallback(env, cq.id, "Đang viết bản khác...");
            await editInlineButtons(env, chatId, msgId, [[{ text: "🔄 Đang tạo bản mới...", callback_data: "noop" }]]);

            if (draft.mode === "tip") ctx.waitUntil(createTipDraft(env));
            else if (draft.mode === "meme") ctx.waitUntil(createMemeDraft(env));
            else if (draft.mode === "remix") ctx.waitUntil(createRemixDraft(env, draft.rawSeed || draft.sourceTitle));
            else ctx.waitUntil(createAndSendDraft(env, [draft.sourceUrl]));
          } else if (action === "skip") {
            await env.STATE_KV.delete(kvKey);
            await answerCallback(env, cq.id, "Đã bỏ qua.");
            await editInlineButtons(env, chatId, msgId, [[{ text: "⏭️ Đã bỏ qua", callback_data: "noop" }]]);
          }
        }
      } catch (_) {}
      return new Response("ok", { status: 200 });
    }

    return new Response("Subtext Studio Worker is running!", { status: 200 });
  },

  async scheduled(event, env, ctx) {
    if (event.cron === "0 13 * * *") {
      ctx.waitUntil(createMemeDraft(env));
    } else {
      ctx.waitUntil(createAndSendDraft(env));
    }
  }
};

// ===== CHẾ ĐỘ 1: /viet (SĂN TIN + GIẢI MÃ) =====
async function createAndSendDraft(env, extraIgnoreUrls = []) {
  const startedAt = Date.now();
  try {
    await sendTelegram(env, "⏳ Đang săn tin & viết nháp...");
    const [recent, items] = await Promise.all([fetchRecentFromSheets(env), fetchAllRss()]);

    const usedUrls = new Set([...recent.map((r) => String(r?.sourceUrl || "")), ...extraIgnoreUrls]);
    const usedTitles = recent.map((r) => String(r?.title || "").toLowerCase()).filter(Boolean);

    const candidates = items.filter((it) => {
      if (!it.link || usedUrls.has(it.link) || it.link.includes("baomoi.com")) return false;
      const low = it.title.toLowerCase();
      if (BLOCKED_KEYWORDS.some((kw) => low.includes(kw))) return false;
      if (usedTitles.some((t) => low.includes(t.slice(0, 25)) || t.includes(low.slice(0, 25)))) return false;
      return true;
    });

    if (!candidates.length) {
      await sendTelegram(env, `⚠️ Không lấy được tin mới từ RSS (tổng: ${items.length}).`);
      return;
    }

    const pool = candidates.slice(0, 12).sort(() => Math.random() - 0.5);
    const skipReasons = [];

    for (const article of pool.slice(0, 3)) {
      if (Date.now() - startedAt > 18000) {
        skipReasons.push("• Dừng sớm để tránh quá giới hạn thời gian.");
        break;
      }

      const sourceName = getSourceName(article.link);
      const prompt = `Bạn là chủ kênh Threads "Subtext Studio" — một Marketer trẻ sắc sảo, chuyên bóc tách nước cờ thương hiệu, sản phẩm & tâm lý khách hàng từ tin tức thật.
Nguồn tin thật (${sourceName}):
Tiêu đề: ${article.title}
Tóm tắt RSS: ${article.desc || article.title}

LUẬT BẮT BUỘC:
1. Chỉ dựa trên sự thật có trong bài báo (bao gồm NỘI DUNG ĐẦY ĐỦ BÀI BÁO bên dưới nếu có). TUYỆT ĐỐI KHÔNG tự bịa thêm % hay số liệu không có trong bài.
2. BẮT BUỘC đưa ít nhất 1 tên thương hiệu, sản phẩm, hành động cụ thể hoặc con số "biết nói" có thật có trong bài vào bài viết; CẤM viết chung chung kiểu "bám sát thế mạnh", "điều chỉnh kịp thời", "tối ưu hóa", "đa kênh", "kỷ nguyên".
3. Viết như người thật gõ Threads: câu ngắn dưới 18 chữ, ngắt dòng thoáng, đúng chính tả tiếng Việt 100%, xưng hô tự nhiên ("mình", "mọi người").
4. BỘ LỌC CHỦ ĐỀ: Đặt safe_to_post = false NGAY nếu tin nói về tai nạn, án mạng, bắt bớ, chính trị nhạy cảm, HOẶC tin thuần hành chính công, đầu tư công, lễ kỷ niệm, trao giải, từ thiện mà không có nước cờ kinh doanh/sản phẩm nào rõ ràng.

Cấu trúc 3 mảnh:
- part1 (Hook — 110–160 ký tự): Mở thẳng bằng 1–2 câu nêu nghịch lý, chi tiết cụ thể hoặc con số gây tò mò nhất trong bài.
- part2 (Giải mã — 180–260 ký tự): Kể rõ thương hiệu/nền tảng đã làm cụ thể việc gì và giải mã tác động tới hành vi mua hàng hoặc túi tiền người dùng.
- part3 (Thảo luận — 100–150 ký tự): 1 câu đúc kết tự nhiên + 1 câu hỏi đời thường sát trải nghiệm hằng ngày (CẤM hỏi kiểu khảo sát). Cuối bài ghi "(Nguồn: ${sourceName})".`;

      const ai = await callAiJson(
        env,
        prompt,
        {
          type: "OBJECT",
          properties: {
            safe_to_post: { type: "BOOLEAN" },
            reason: { type: "STRING" },
            part1: { type: "STRING" },
            part2: { type: "STRING" },
            part3: { type: "STRING" }
          },
          required: ["safe_to_post", "reason", "part1", "part2", "part3"]
        },
        article.link,
        true
      );

      if (!ai.safe_to_post) {
        skipReasons.push(`• ${article.title.slice(0, 40)}... (${ai.reason || "không đạt lọc"})`);
        continue;
      }

      const p1 = clampText(ai.part1, 420);
      const p2 = clampText(ai.part2, 420);
      const p3 = clampText(ai.part3, 420);

      const draftId = crypto.randomUUID().slice(0, 8);
      await env.STATE_KV.put(`draft:${draftId}`, JSON.stringify({
        id: draftId,
        mode: "viet",
        status: "pending",
        sourceTitle: article.title,
        sourceUrl: article.link,
        parts: [p1, p2, p3]
      }), { expirationTtl: 86400 });

      const preview =
        `📰 <b>TIN GỐC (${escHtml(sourceName)}):</b> ${escHtml(article.title)}\n🔗 ${escHtml(article.link)}\n\n` +
        `<b>[1/3 - Hook]</b> (${p1.length} ký tự)\n${escHtml(p1)}\n\n` +
        `<b>[2/3 - Giải mã]</b> (${p2.length} ký tự)\n${escHtml(p2)}\n\n` +
        `<b>[3/3 - Thảo luận]</b> (${p3.length} ký tự)\n${escHtml(p3)}`;

      await sendTelegram(env, preview, draftButtons(draftId));
      return;
    }

    await sendTelegram(env, `⚠️ Chưa chọn được tin phù hợp:\n${skipReasons.join("\n")}`);
  } catch (err) {
    await sendTelegram(env, `❌ Lỗi /viet: ${escHtml(err.message)}`);
  }
}

// ===== CHẾ ĐỘ 2: /tip (MẸO THỰC CHIẾN DỄ HIỂU 70/30) =====
async function createTipDraft(env) {
  try {
    await sendTelegram(env, "💡 Đang nghĩ mẹo thực chiến mới...");
    const recent = await fetchRecentFromSheets(env);
    const usedText = recent.map((r) => String(r?.title || "").toLowerCase()).filter(Boolean).join(" | ");
    const freshTopics = TIP_TOPICS.filter((t) => !usedText.includes(t.slice(0, 22).toLowerCase()));
    const pool = freshTopics.length ? freshTopics : TIP_TOPICS;
    const topic = Math.random() < 0.7
      ? pool[Math.floor(Math.random() * pool.length)]
      : `Tự chọn 1 mẹo hoàn toàn mới (web/app miễn phí hay, tính năng AI mới, marketing hoặc mẹo văn phòng) không trùng với các chủ đề đã viết gần đây: ${usedText.slice(0, 300) || "chưa có"}`;

    const prompt = `Bạn là một người rành công nghệ & Marketing chia sẻ mẹo hay lên Threads.
Chủ đề hôm nay: "${topic}"

Hãy viết 1 bài Threads ĐƠN (chỉ 1 đoạn duy nhất, tối đa 400 ký tự, ngắt 3 đoạn nhỏ thoáng mắt) theo đúng công thức:
1. Mở bài thu hút: Chỉ ra 1 thói quen sai lầm nhiều người hay dính hoặc mở đầu kiểu giật gân gây tò mò (ví dụ: "CẢNH BÁO ae dùng AI biết gì chưa...", "Thấy nhiều ae vẫn...", "Bỏ ngay thói quen này đi...").
2. Giải pháp thực chiến (DỄ HIỂU VỚI MỌI NGƯỜI): Khi gặp chủ đề về web/công cụ, hãy nêu rõ tên web và công dụng thực tế bằng ngôn ngữ bình dân dễ hiểu (kiểu "Bỏ ngay cách ngồi lướt soi từng bài của đối thủ bằng tay đi ae, vào web này dán link phát ra hết..."). Trình bày gọn trong 2–3 dòng để cả người rành công nghệ lẫn người "mù công nghệ" đọc là hiểu và làm theo được ngay, muốn bấm Lưu bài liền (tránh thuật ngữ hàn lâm hay thông số kỹ thuật khó hiểu như "14sp", "API", "CSS"...).
3. Câu chốt đời thường như đồng nghiệp rỉ tai nhau (ví dụ: "Lưu lại lỡ cần nha ae 😉", "Thử liền đi wow lắm nha 😳", "Biết sớm có phải đỡ khổ khum 😆😆") — TUYỆT ĐỐI KHÔNG viết giọng hô hào sến súa kiểu quảng cáo ("Kiểm tra ngay để luôn nổi bật!").

GU BIỂU CẢM LINH HOẠT (Tùy bài mà chèn 1–2 điểm nhấn cho tự nhiên, KHÔNG lạm dụng):
- Có thể dùng cụm từ cảm thán đời thường ("wow lắm nha", "đỉnh thật sự", ":v", "=))")...
- Có thể dùng dấu chấm than nhấn mạnh ("!!!!") hoặc emoji biểu cảm hợp ngữ cảnh (😉, 😏, 😳, 😆😆, 👀, 🤯...)...
- CẤM từ sáo rỗng ("kỷ nguyên", "tối ưu hóa", "đột phá"), KHÔNG cần ghi nguồn báo.

Trả về JSON gồm: title (tóm tắt chủ đề 5-7 chữ) và post (nội dung hoàn chỉnh <= 400 ký tự).`;

    const ai = await callAiJson(env, prompt, {
      type: "OBJECT",
      properties: { title: { type: "STRING" }, post: { type: "STRING" } },
      required: ["title", "post"]
    });

    const post = clampText(ai.post, 440);
    const draftId = crypto.randomUUID().slice(0, 8);
    await env.STATE_KV.put(`draft:${draftId}`, JSON.stringify({
      id: draftId,
      mode: "tip",
      status: "pending",
      sourceTitle: `[TIP] ${ai.title || topic}`,
      sourceUrl: "tip",
      parts: [post]
    }), { expirationTtl: 86400 });

    await sendTelegram(
      env,
      `💡 <b>NHÁP MẸO THỰC CHIẾN</b> (${post.length} ký tự)\n\n${escHtml(post)}`,
      draftButtons(draftId)
    );
  } catch (err) {
    await sendTelegram(env, `❌ Lỗi /tip: ${escHtml(err.message)}`);
  }
}

// ===== CHẾ ĐỘ 3: /meme (TÀO LAO + ẢNH MEME TỪ GITHUB/KV CACHE) =====
async function createMemeDraft(env) {
  try {
    await sendTelegram(env, "🎭 Đang chọn meme & nghĩ câu tào lao...");
    const files = await fetchMemeFiles(env);
    if (!files.length) {
      await sendTelegram(env, "⚠️ Chưa lấy được danh sách ảnh meme từ GitHub (có thể đang bị giới hạn 60 lượt/giờ). Bạn thử bấm /syncmeme sau ít phút nhé!");
      return;
    }

    const prompt = `Bạn là một Marketer Gen Z hay viết mấy câu tào lao hài hước, châm biếm nhẹ nhàng chuyện công sở, deadline, chạy ads, khách hàng sửa file, lương cuối tháng, HOẶC các quan điểm gây tranh cãi nhẹ / chia 2 phe (hot take về đi làm, tiền bạc, AI, văn hóa công sở, tình yêu...) lên Threads để kéo mọi người vào bình luận.
Danh sách tên file ảnh meme đang có sẵn:
${files.join(", ")}

${GENZ_EXPRESSION_GUIDE}

Yêu cầu:
1. Chọn đúng 1 tên file ảnh (y hệt chữ trong danh sách trên) khớp tâm trạng nhất.
2. Viết 1 caption NGẮN GỌN (1–3 câu, tối đa 220 ký tự) thật tự nhiên, bỗ bã kiểu bạn bè nói chuyện trên Threads, hài hước hoặc khơi mào tranh luận nhẹ (không toxic, không đụng chạm chính trị/tên cá nhân thật).
3. Không mở đầu bằng các mẫu sáo rỗng như "Khi bạn...", "Cảm giác...", "Có ai như mình không...". Không dùng hashtag.

Trả về JSON gồm: meme_file (tên file chính xác) và caption (nội dung).`;

    const ai = await callAiJson(env, prompt, {
      type: "OBJECT",
      properties: { meme_file: { type: "STRING" }, caption: { type: "STRING" } },
      required: ["meme_file", "caption"]
    });

    const chosen = files.includes(ai.meme_file) ? ai.meme_file : files[Math.floor(Math.random() * files.length)];
    const imageUrl = `${MEME_RAW_BASE}${encodeURIComponent(chosen)}`;
    const caption = clampText(ai.caption, 280);

    const draftId = crypto.randomUUID().slice(0, 8);
    await env.STATE_KV.put(`draft:${draftId}`, JSON.stringify({
      id: draftId,
      mode: "meme",
      status: "pending",
      sourceTitle: `[MEME] ${chosen}`,
      sourceUrl: imageUrl,
      imageUrl,
      parts: [caption]
    }), { expirationTtl: 86400 });

    await sendTelegramPhoto(
      env,
      imageUrl,
      `🎭 <b>NHÁP MEME</b> (${escHtml(chosen)})\n\n${escHtml(caption)}`,
      draftButtons(draftId)
    );
  } catch (err) {
    await sendTelegram(env, `❌ Lỗi /meme: ${escHtml(err.message)}`);
  }
}

async function syncMemeCache(env) {
  const files = await fetchMemeFiles(env, true);
  if (files.length) {
    await sendTelegram(env, `✅ Đã cập nhật <b>${files.length}</b> ảnh meme từ GitHub vào bộ nhớ đệm!`);
  } else {
    await sendTelegram(env, "⚠️ GitHub API đang tạm giới hạn lượt gọi, chưa đồng bộ mới được. Thử lại sau vài phút nhé!");
  }
}

// ===== CHẾ ĐỘ 4: /remix (XÀO LẠI BÀI VIRAL) =====
async function createRemixDraft(env, sampleText) {
  try {
    await sendTelegram(env, "✨ Đang giải mã cấu trúc & xào lại bài mới...");
    const prompt = `Bạn là chủ kênh Threads "Subtext Studio". Dưới đây là một bài viết đang viral trên Threads:
"""
${sampleText.slice(0, 1500)}
"""

Nhiệm vụ:
1. Phân tích ngầm xem tại sao bài này thu hút (nghịch lý, nỗi đau, châm biếm, chia sẻ mẹo hay hỏi chọn phe).
2. Viết lại một bài MỚI HOÀN TOÀN (tối đa 420 ký tự, không đạo văn hay chép lại câu cũ, đổi sang bối cảnh Marketing/công sở/đời sống Việt Nam) giữ đúng nhịp độ cuốn hút và độ ngắn gọn đó.
3. Nếu bài gốc mang vibe hài hước, tào lao hoặc tranh luận đời thường, hãy áp dụng phong cách Gen Z tự nhiên dưới đây (còn nếu bài gốc là mẹo chuyên môn nghiêm túc thì giữ giọng ngang hàng, gãy gọn, chỉ điểm xuyết nhẹ nếu hợp):

${GENZ_EXPRESSION_GUIDE}

Trả về JSON gồm: title (chủ đề ngắn gọn) và post (nội dung bài viết mới <= 420 ký tự).`;

    const ai = await callAiJson(env, prompt, {
      type: "OBJECT",
      properties: { title: { type: "STRING" }, post: { type: "STRING" } },
      required: ["title", "post"]
    });

    const post = clampText(ai.post, 460);
    const draftId = crypto.randomUUID().slice(0, 8);
    await env.STATE_KV.put(`draft:${draftId}`, JSON.stringify({
      id: draftId,
      mode: "remix",
      status: "pending",
      sourceTitle: `[REMIX] ${ai.title || sampleText.slice(0, 40)}`,
      sourceUrl: "remix",
      rawSeed: sampleText,
      parts: [post]
    }), { expirationTtl: 86400 });

    await sendTelegram(
      env,
      `✨ <b>NHÁP REMIX</b> (${post.length} ký tự)\n\n${escHtml(post)}`,
      draftButtons(draftId)
    );
  } catch (err) {
    await sendTelegram(env, `❌ Lỗi /remix: ${escHtml(err.message)}`);
  }
}

// ===== ĐĂNG THREADS (HỖ TRỢ CẢ CHỮ ĐƠN, 2 MẢNH VÀ ẢNH MEME) =====
async function publishDraft(env, kvKey, draft, chatId, msgId) {
  try {
    const token = await getValidThreadsToken(env);
    const userId = env.THREADS_USER_ID;

    if (draft.mode === "meme" && draft.imageUrl) {
      const imgRes = await fetch(env.SHEETS_WEBAPP_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "publish_image",
          userId,
          token,
          imageUrl: draft.imageUrl,
          caption: draft.parts[0]
        })
      }).then((r) => r.json());
      if (!imgRes.ok) throw new Error(imgRes.error || "Không đăng được ảnh meme.");
    } else {
      const postParts = draft.mode === "viet" && draft.parts.length >= 3
        ? [draft.parts[0], `${draft.parts[1]}\n\n${draft.parts[2]}`.slice(0, 480)]
        : [draft.parts[0]];

      let replyToId = null;
      for (let i = 0; i < postParts.length; i++) {
        const params = new URLSearchParams({
          media_type: "TEXT",
          text: postParts[i],
          access_token: token
        });
        if (replyToId) params.set("reply_to_id", replyToId);

        const createRes = await fetch(`https://graph.threads.net/v1.0/${userId}/threads`, {
          method: "POST",
          body: params
        }).then((r) => r.json());
        if (!createRes.id) throw new Error(`Lỗi tạo mảnh ${i + 1}: ${JSON.stringify(createRes)}`);

        await sleep(700);

        const pubRes = await fetch(`https://graph.threads.net/v1.0/${userId}/threads_publish`, {
          method: "POST",
          body: new URLSearchParams({ creation_id: createRes.id, access_token: token })
        }).then((r) => r.json());
        if (!pubRes.id) throw new Error(`Lỗi publish mảnh ${i + 1}: ${JSON.stringify(pubRes)}`);

        replyToId = pubRes.id;
        if (i < postParts.length - 1) await sleep(700);
      }
    }

    draft.status = "published";
    await Promise.all([
      env.STATE_KV.put(kvKey, JSON.stringify(draft), { expirationTtl: 86400 }),
      logToSheets(env, {
        sourceTitle: draft.sourceTitle,
        sourceUrl: draft.sourceUrl,
        part1: draft.parts[0] || "",
        part2: draft.parts[1] || "",
        part3: draft.parts[2] || "",
        threadsUrl: THREADS_PROFILE_URL,
        status: "Đã đăng"
      }),
      editInlineButtons(env, chatId, msgId, [[{ text: "✅ Đã đăng lên Threads", url: THREADS_PROFILE_URL }]])
    ]);
  } catch (err) {
    draft.status = "pending";
    await env.STATE_KV.put(kvKey, JSON.stringify(draft), { expirationTtl: 86400 });
    await editInlineButtons(env, chatId, msgId, [[
      { text: "🔁 Thử đăng lại", callback_data: `approve:${draft.id}` },
      { text: "❌ Bỏ", callback_data: `skip:${draft.id}` }
    ]]);
    await sendTelegram(env, `❌ Đăng Threads thất bại: ${escHtml(err.message)}`);
  }
}

async function getValidThreadsToken(env) {
  let stored = await env.STATE_KV.get("threads_token_data", "json");
  if (!stored || !stored.token) {
    stored = { token: env.THREADS_TOKEN, refreshedAt: Date.now() };
    await env.STATE_KV.put("threads_token_data", JSON.stringify(stored));
    return stored.token;
  }
  const daysSince = (Date.now() - (stored.refreshedAt || 0)) / (1000 * 60 * 60 * 24);
  if (daysSince >= 35) {
    const res = await fetch(
      `https://graph.threads.net/refresh_access_token?grant_type=th_refresh_token&access_token=${encodeURIComponent(stored.token)}`
    ).then((r) => r.json());
    if (res.access_token) {
      stored = { token: res.access_token, refreshedAt: Date.now() };
      await env.STATE_KV.put("threads_token_data", JSON.stringify(stored));
    }
  }
  return stored.token;
}

// ===== HELPERS CHUNG =====
async function callAiJson(env, prompt, responseSchema, articleUrl = "", preferFast = false) {
  const timeoutMs = env.GROQ_API_KEY ? 16000 : 22000;
  try {
    const res = await fetch(env.SHEETS_WEBAPP_URL, {
      method: "POST",
      signal: AbortSignal.timeout(timeoutMs),
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "gemini",
        apiKey: env.GEMINI_API_KEY,
        groqKey: env.GROQ_API_KEY || "",
        articleUrl,
        preferFast,
        payload: {
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json", responseSchema }
        }
      })
    }).then((r) => r.json());

    if (res.error) throw new Error(`AI API: ${res.error.message}`);
    let rawText = res?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) throw new Error("AI không trả về nội dung.");
    rawText = rawText.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
    return JSON.parse(rawText);
  } catch (err) {
    if (env.GROQ_API_KEY) {
      return await callGroqDirect(env, prompt, responseSchema);
    }
    throw err;
  }
}

async function callGroqDirect(env, prompt, responseSchema) {
  const keys = Object.keys(responseSchema?.properties || {}).join(", ");
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    signal: AbortSignal.timeout(9000),
    headers: {
      "Authorization": `Bearer ${env.GROQ_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "openai/gpt-oss-120b",
      temperature: 0.7,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: `Chỉ trả về JSON hợp lệ chứa đúng các key: ${keys}.` },
        { role: "user", content: prompt }
      ]
    })
  }).then((r) => r.json());

  if (res.error) throw new Error(`Groq API: ${res.error.message}`);
  let rawText = res?.choices?.[0]?.message?.content;
  if (!rawText) throw new Error("Groq không trả về nội dung.");
  rawText = rawText.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
  return JSON.parse(rawText);
}

async function fetchMemeFiles(env, forceRefresh = false) {
  if (!forceRefresh) {
    const cached = await env.STATE_KV.get("meme_files_cache", "json");
    if (Array.isArray(cached) && cached.length) return cached;
  }

  try {
    const headers = {
      "User-Agent": "subtext-studio-worker",
      "Accept": "application/vnd.github+json"
    };
    if (env.GITHUB_TOKEN) {
      headers["Authorization"] = `Bearer ${env.GITHUB_TOKEN}`;
    }

    const res = await fetch(MEME_REPO_API, {
      signal: AbortSignal.timeout(4000),
      headers
    }).then((r) => r.json());

    if (Array.isArray(res)) {
      const files = res
        .map((f) => f.name)
        .filter((name) => /\.(jpe?g|png)$/i.test(name));
      if (files.length) {
        await Promise.all([
          env.STATE_KV.put("meme_files_cache", JSON.stringify(files), { expirationTtl: 21600 }),
          env.STATE_KV.put("meme_files_backup", JSON.stringify(files))
        ]);
        return files;
      }
    }
  } catch (_) {}

  const backup = await env.STATE_KV.get("meme_files_backup", "json");
  return Array.isArray(backup) ? backup : [];
}

function draftButtons(draftId) {
  return {
    inline_keyboard: [[
      { text: "✅ Đăng lên Threads", callback_data: `approve:${draftId}` },
      { text: "🔄 Viết lại", callback_data: `rewrite:${draftId}` },
      { text: "❌ Bỏ", callback_data: `skip:${draftId}` }
    ]]
  };
}

function clampText(text, maxLen = 420) {
  const clean = String(text || "").trim();
  if (clean.length <= maxLen) return clean;
  const sub = clean.slice(0, maxLen - 3);
  const lastDot = Math.max(sub.lastIndexOf("."), sub.lastIndexOf("!"), sub.lastIndexOf("?"));
  return lastDot > maxLen * 0.45 ? sub.slice(0, lastDot + 1) : `${sub}...`;
}

async function fetchAllRss() {
  const picked = [...NEWS_SOURCES].sort(() => Math.random() - 0.5).slice(0, 2);
  const results = await Promise.all(
    picked.map(async (feedUrl) => {
      try {
        const xml = await fetch(feedUrl, {
          signal: AbortSignal.timeout(4000),
          headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
            "Cookie": "CONSENT=YES+cb"
          }
        }).then((r) => r.text());

        const chunks = xml.slice(0, 20000).split("<item>").slice(1);
        const list = [];
        for (const block of chunks) {
          const title = decodeXml(tagVal(block, "title"));
          const link = cleanNewsUrl(decodeXml(tagVal(block, "link")));
          const desc = decodeXml(tagVal(block, "description")).replace(/<[^>]+>/g, " ").trim();
          if (title && link) list.push({ title, link, desc });
        }
        return list;
      } catch (_) {
        return [];
      }
    })
  );
  return results.flat();
}

function cleanNewsUrl(raw) {
  try {
    const u = new URL(raw);
    const real = u.searchParams.get("url");
    return real ? decodeURIComponent(real) : raw;
  } catch {
    return raw;
  }
}

function getSourceName(link) {
  try {
    const host = new URL(link).hostname.replace(/^www\./, "").toLowerCase();
    if (host.includes("cafebiz")) return "CafeBiz";
    if (host.includes("cafef")) return "CafeF";
    if (host.includes("tuoitre")) return "Tuổi Trẻ";
    if (host.includes("vnexpress")) return "VnExpress";
    if (host.includes("vietnamnet")) return "VietNamNet";
    if (host.includes("thanhnien")) return "Thanh Niên";
    return host.split(".")[0];
  } catch {
    return "Báo chí";
  }
}

const tagVal = (xml, tag) => {
  const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i"));
  return m ? m[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").trim() : "";
};

const decodeXml = (s) =>
  s.replaceAll("&" + "amp;", "&")
   .replaceAll("&" + "lt;", "<")
   .replaceAll("&" + "gt;", ">")
   .replaceAll("&" + "quot;", '"')
   .replaceAll("&" + "#39;", "'")
   .replaceAll("&" + "apos;", "'")
   .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));

const escHtml = (s) =>
  String(s || "").replaceAll("&", "&" + "amp;").replaceAll("<", "&" + "lt;").replaceAll(">", "&" + "gt;");

async function fetchRecentFromSheets(env) {
  try {
    const res = await fetch(env.SHEETS_WEBAPP_URL, {
      signal: AbortSignal.timeout(3500)
    }).then((r) => r.json());
    return Array.isArray(res.recent) ? res.recent : [];
  } catch {
    return [];
  }
}

async function logToSheets(env, payload) {
  try {
    await fetch(env.SHEETS_WEBAPP_URL, {
      method: "POST",
      signal: AbortSignal.timeout(5000),
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  } catch (_) {}
}

async function sendTelegram(env, text, reply_markup) {
  const res = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: env.MY_CHAT_ID,
      text,
      parse_mode: "HTML",
      disable_web_page_preview: true,
      ...(reply_markup ? { reply_markup } : {})
    })
  });
  if (!res.ok) {
    await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: env.MY_CHAT_ID,
        text: text.replace(/<[^>]+>/g, ""),
        disable_web_page_preview: true,
        ...(reply_markup ? { reply_markup } : {})
      })
    });
  }
}

async function sendTelegramPhoto(env, photoUrl, caption, reply_markup) {
  const res = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendPhoto`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: env.MY_CHAT_ID,
      photo: photoUrl,
      caption,
      parse_mode: "HTML",
      ...(reply_markup ? { reply_markup } : {})
    })
  });
  if (!res.ok) {
    await sendTelegram(env, `${caption}\n\n🖼️ ${photoUrl}`, reply_markup);
  }
}

async function answerCallback(env, callback_query_id, text) {
  await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/answerCallbackQuery`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ callback_query_id, text })
  });
}

async function editInlineButtons(env, chat_id, message_id, inline_keyboard) {
  await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/editMessageReplyMarkup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id, message_id, reply_markup: { inline_keyboard } })
  });
}
