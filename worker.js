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

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/setup") {
      const webhookUrl = `${url.origin}/`;
      const res = await fetch(
        `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/setWebhook?url=${encodeURIComponent(webhookUrl)}&drop_pending_updates=true`
      ).then((r) => r.json());
      return new Response(JSON.stringify({ webhook: res }, null, 2), {
        headers: { "Content-Type": "application/json; charset=utf-8" }
      });
    }

    if (request.method === "GET" && url.pathname === "/test-draft") {
      return new Response("Đã khóa /test-draft. Hãy nhắn /viet trên Telegram!", { status: 200 });
    }

    if (request.method === "POST") {
      try {
        const update = await request.json();

        if (update.message?.text) {
          const chatId = String(update.message.chat.id);
          if (chatId === String(env.MY_CHAT_ID)) {
            const cmd = update.message.text.trim().toLowerCase();
            if (cmd === "/viet" || cmd === "/tao") {
              ctx.waitUntil(createAndSendDraft(env));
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
            await answerCallback(env, cq.id, "Đang chọn tin & viết lại góc mới...");
            await editInlineButtons(env, chatId, msgId, [[{ text: "🔄 Đang viết lại...", callback_data: "noop" }]]);
            ctx.waitUntil(createAndSendDraft(env, [draft.sourceUrl]));
          } else if (action === "skip") {
            await env.STATE_KV.delete(kvKey);
            await answerCallback(env, cq.id, "Đã bỏ qua bài này.");
            await editInlineButtons(env, chatId, msgId, [[{ text: "⏭️ Đã bỏ qua", callback_data: "noop" }]]);
          }
        }
      } catch (_) {}
      return new Response("ok", { status: 200 });
    }

    return new Response("Threads Autopilot Worker is running!", { status: 200 });
  },

  async scheduled(event, env, ctx) {
    ctx.waitUntil(createAndSendDraft(env));
  }
};

// ===== LUỒNG SĂN TIN -> APPS SCRIPT (ĐỌC FULL BÀI + GEMINI) -> NHÁP TELEGRAM =====
async function createAndSendDraft(env, extraIgnoreUrls = []) {
  try {
    await sendTelegram(env, "⏳ Đang săn tin & viết nháp...");
    const [recent, items] = await Promise.all([
      fetchRecentFromSheets(env),
      fetchAllRss()
    ]);

    const usedUrls = new Set([...recent.map((r) => r.sourceUrl), ...extraIgnoreUrls]);
    const usedTitles = recent.map((r) => r.title.toLowerCase());

    const candidates = items.filter((it) => {
      if (!it.link || usedUrls.has(it.link)) return false;
      if (it.link.includes("baomoi.com")) return false;
      const low = it.title.toLowerCase();
      if (BLOCKED_KEYWORDS.some((kw) => low.includes(kw))) return false;
      if (usedTitles.some((t) => t && (low.includes(t.slice(0, 25)) || t.includes(low.slice(0, 25))))) return false;
      return true;
    });

    if (!candidates.length) {
      await sendTelegram(env, `⚠️ Không lấy được tin mới từ RSS (tổng: ${items.length}).`);
      return;
    }

    // Xáo trộn nhẹ top 12 tin mới nhất để mỗi ngày một nguồn báo khác nhau
    const pool = candidates.slice(0, 12).sort(() => Math.random() - 0.5);
    const skipReasons = [];

    for (const article of pool.slice(0, 5)) {
      const sourceName = getSourceName(article.link);
      const ai = await generateThreadWithGemini(env, article.title, article.desc || article.title, sourceName, article.link);
      if (!ai.safe_to_post) {
        skipReasons.push(`• ${article.title.slice(0, 40)}... (${ai.reason || "không an toàn"})`);
        continue;
      }

      const p1 = clamp420(ai.part1);
      const p2 = clamp420(ai.part2);
      const p3 = clamp420(ai.part3);

      const draftId = crypto.randomUUID().slice(0, 8);
      const draft = {
        id: draftId,
        status: "pending",
        sourceTitle: article.title,
        sourceUrl: article.link,
        parts: [p1, p2, p3]
      };
      await env.STATE_KV.put(`draft:${draftId}`, JSON.stringify(draft), { expirationTtl: 86400 });

      const previewText =
        `📰 <b>TIN GỐC (${escHtml(sourceName)}):</b> ${escHtml(article.title)}\n` +
        `🔗 ${escHtml(article.link)}\n\n` +
        `<b>[1/3 - Hook]</b> (${p1.length} ký tự)\n${escHtml(p1)}\n\n` +
        `<b>[2/3 - Giải mã]</b> (${p2.length} ký tự)\n${escHtml(p2)}\n\n` +
        `<b>[3/3 - Thảo luận]</b> (${p3.length} ký tự)\n${escHtml(p3)}`;

      await sendTelegram(env, previewText, {
        inline_keyboard: [[
          { text: "✅ Đăng lên Threads", callback_data: `approve:${draftId}` },
          { text: "🔄 Đổi bài khác", callback_data: `rewrite:${draftId}` },
          { text: "❌ Bỏ", callback_data: `skip:${draftId}` }
        ]]
      });
      return;
    }

    await sendTelegram(env, `⚠️ Đã thử 3 tin nhưng đều bị loại:\n${skipReasons.join("\n")}`);
  } catch (err) {
    await sendTelegram(env, `❌ Lỗi chi tiết: ${escHtml(err.message)}`);
  }
}

// ===== ĐĂNG THREAD SIÊU TỐC (HOOK + REPLY GỘP) + TỰ GIA HẠN TOKEN =====
async function publishDraft(env, kvKey, draft, chatId, msgId) {
  try {
    const token = await getValidThreadsToken(env);
    const userId = env.THREADS_USER_ID;
    const combinedReply = `${draft.parts[1]}\n\n${draft.parts[2]}`.slice(0, 480);
    const postParts = [draft.parts[0], combinedReply];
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
      if (i === 0) await sleep(700);
    }

    const threadsUrl = "https://www.threads.net/@haehaehae.1";
    draft.status = "published";
    await Promise.all([
      env.STATE_KV.put(kvKey, JSON.stringify(draft), { expirationTtl: 86400 }),
      logToSheets(env, {
        sourceTitle: draft.sourceTitle,
        sourceUrl: draft.sourceUrl,
        part1: draft.parts[0],
        part2: draft.parts[1],
        part3: draft.parts[2],
        threadsUrl,
        status: "Đã đăng"
      }),
      editInlineButtons(env, chatId, msgId, [[{ text: "✅ Đã đăng lên Threads", url: threadsUrl }]])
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

// ===== GEMINI QUA APPS SCRIPT (ĐỌC FULL BÀI + GIỌNG VĂN SUBTEXT STUDIO) =====
async function generateThreadWithGemini(env, title, content, sourceName = "Báo chí", articleUrl = "") {
  const prompt = `Bạn là chủ kênh Threads "Subtext Studio" — một Marketer trẻ sắc sảo, chuyên bóc tách nước cờ thương hiệu, sản phẩm & tâm lý khách hàng từ tin tức thật.
Nguồn tin thật (${sourceName}):
Tiêu đề: ${title}
Tóm tắt RSS: ${content}

LUẬT BẮT BUỘC:
1. Chỉ dựa trên sự thật có trong bài báo (bao gồm NỘI DUNG ĐẦY ĐỦ BÀI BÁO bên dưới nếu có). TUYỆT ĐỐI KHÔNG tự bịa thêm % hay số liệu không có trong bài.
2. BẮT BUỘC đưa ít nhất 1 tên thương hiệu, sản phẩm, hành động cụ thể hoặc con số "biết nói" có thật trong bài vào bài viết; CẤM viết chung chung kiểu "bám sát thế mạnh", "điều chỉnh kịp thời", "tối ưu hóa", "đa kênh", "kỷ nguyên".
3. Viết như người thật gõ Threads: câu ngắn dưới 18 chữ, ngắt dòng thoáng, đúng chính tả tiếng Việt 100%, xưng hô tự nhiên ("mình", "mọi người").
4. BỘ LỌC CHỦ ĐỀ: Đặt safe_to_post = false NGAY nếu tin nói về tai nạn, án mạng, bắt bớ, chính trị nhạy cảm, HOẶC tin thuần hành chính công, đầu tư công, lễ kỷ niệm, trao giải, từ thiện mà không có nước cờ kinh doanh/sản phẩm nào rõ ràng.

Cấu trúc 3 mảnh:
- part1 (Hook — khoảng 110–180 ký tự): Mở thẳng bằng 1–2 câu nêu nghịch lý, chi tiết cụ thể hoặc con số gây tò mò nhất trong bài khiến người lướt Threads khựng lại đọc tiếp.
- part2 (Giải mã — khoảng 220–320 ký tự): Kể rõ thương hiệu/nền tảng đã làm cụ thể việc gì và giải mã tác động thực tế tới hành vi mua hàng hoặc túi tiền của người tiêu dùng.
- part3 (Thảo luận — khoảng 120–170 ký tự): 1 câu đúc kết tự nhiên + 1 câu hỏi đời thường sát trải nghiệm hằng ngày để kéo comment (CẤM hỏi kiểu khảo sát/phỏng vấn). Cuối bài ghi "(Nguồn: ${sourceName})".`;

  const res = await fetch(env.SHEETS_WEBAPP_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      action: "gemini",
      apiKey: env.GEMINI_API_KEY,
      groqKey: env.GROQ_API_KEY || "",
      articleUrl,
      payload: {
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              safe_to_post: { type: "BOOLEAN" },
              reason: { type: "STRING" },
              part1: { type: "STRING" },
              part2: { type: "STRING" },
              part3: { type: "STRING" }
            },
            required: ["safe_to_post", "reason", "part1", "part2", "part3"]
          }
        }
      }
    })
  }).then((r) => r.json());

  if (res.error) throw new Error(`Gemini API: ${res.error.message}`);
  const rawText = res?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) throw new Error("Gemini không trả về nội dung.");
  return JSON.parse(rawText);
}

function clamp420(text) {
  const clean = String(text || "").trim();
  if (clean.length <= 420) return clean;
  const sub = clean.slice(0, 417);
  const lastDot = Math.max(sub.lastIndexOf("."), sub.lastIndexOf("!"), sub.lastIndexOf("?"));
  return lastDot > 200 ? sub.slice(0, lastDot + 1) : `${sub}...`;
}

// ===== RSS XOAY VÒNG ĐA NGUỒN, SHEETS & TELEGRAM HELPERS =====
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
    const res = await fetch(env.SHEETS_WEBAPP_URL).then((r) => r.json());
    return Array.isArray(res.recent) ? res.recent : [];
  } catch {
    return [];
  }
}

async function logToSheets(env, payload) {
  await fetch(env.SHEETS_WEBAPP_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
}

async function sendTelegram(env, text, reply_markup) {
  await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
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
