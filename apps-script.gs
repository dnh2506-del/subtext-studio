const SHEET_NAME = "NhatKy";

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow([
      "Thời gian",
      "Tiêu đề / Chủ đề",
      "Link gốc / Loại",
      "Mảnh 1",
      "Mảnh 2",
      "Mảnh 3",
      "Link Threads",
      "Trạng thái"
    ]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doGet(e) {
  const sheet = getOrCreateSheet();
  const lastRow = sheet.getLastRow();
  const recent = [];
  if (lastRow > 1) {
    const start = Math.max(2, lastRow - 24);
    const values = sheet.getRange(start, 1, lastRow - start + 1, 3).getValues();
    for (let i = values.length - 1; i >= 0; i--) {
      recent.push({
        time: values[i][0],
        title: String(values[i][1] || ""),
        sourceUrl: String(values[i][2] || "")
      });
    }
  }
  return ContentService
    .createTextOutput(JSON.stringify({ recent }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const data = JSON.parse(e.postData.contents || "{}");

  // 1. Gọi AI (Gemini + Groq fallback từ mạnh -> yếu)
  if (data.action === "gemini") {
    const fullText = fetchArticleText(data.articleUrl);
    if (fullText && data.payload?.contents?.[0]?.parts?.[0]?.text) {
      data.payload.contents[0].parts[0].text += "\n\nNỘI DUNG ĐẦY ĐỦ BÀI BÁO:\n" + fullText;
    }

    const cascade = data.preferFast
  ? [
      { provider: "gemini", model: "gemini-3.6-flash" },
      { provider: "gemini", model: "gemini-4-hydrogen" },
      { provider: "groq",   model: "openai/gpt-oss-120b" }
    ]
  : [
      { provider: "gemini", model: "gemini-4-hydrogen" },
      { provider: "gemini", model: "gemini-3.6-flash" },
      { provider: "groq",   model: "openai/gpt-oss-120b" }
    ];

    let lastText = JSON.stringify({ error: { message: "Không gọi được model nào." } });
    for (const item of cascade) {
      if (item.provider === "gemini") {
        const url = "https://generativelanguage.googleapis.com/v1beta/models/" + item.model + ":generateContent?key=" + encodeURIComponent(data.apiKey);
        const resp = UrlFetchApp.fetch(url, {
          method: "post",
          contentType: "application/json",
          payload: JSON.stringify(data.payload),
          muteHttpExceptions: true
        });
        lastText = resp.getContentText();
        if (resp.getResponseCode() === 200) break;
      } else if (item.provider === "groq" && data.groqKey) {
        const groqWrapped = callGroqAsGemini(data.groqKey, item.model, data.payload.contents[0].parts[0].text);
        if (groqWrapped) {
          lastText = groqWrapped;
          break;
        }
      }
    }

    return ContentService
      .createTextOutput(lastText)
      .setMimeType(ContentService.MimeType.JSON);
  }

  // 2. Đăng bài kèm ảnh Meme lên Threads (tránh timeout 30s của Cloudflare)
  if (data.action === "publish_image") {
    const res = publishThreadsImage(data.userId, data.token, data.imageUrl, data.caption);
    return ContentService
      .createTextOutput(JSON.stringify(res))
      .setMimeType(ContentService.MimeType.JSON);
  }

  // 3. Ghi nhật ký Google Sheets
  const sheet = getOrCreateSheet();
  sheet.appendRow([
    Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm"),
    data.sourceTitle || "",
    data.sourceUrl || "",
    data.part1 || "",
    data.part2 || "",
    data.part3 || "",
    data.threadsUrl || "",
    data.status || "Đã đăng"
  ]);
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function publishThreadsImage(userId, token, imageUrl, caption) {
  try {
    const createResp = UrlFetchApp.fetch("https://graph.threads.net/v1.0/" + userId + "/threads", {
      method: "post",
      payload: {
        media_type: "IMAGE",
        image_url: imageUrl,
        text: caption || "",
        access_token: token
      },
      muteHttpExceptions: true
    });
    const createData = JSON.parse(createResp.getContentText() || "{}");
    if (!createData.id) return { ok: false, error: "Tạo container ảnh lỗi: " + createResp.getContentText() };

    for (let i = 0; i < 8; i++) {
      Utilities.sleep(2000);
      const stResp = UrlFetchApp.fetch(
        "https://graph.threads.net/v1.0/" + createData.id + "?fields=status&access_token=" + encodeURIComponent(token),
        { muteHttpExceptions: true }
      );
      const stData = JSON.parse(stResp.getContentText() || "{}");
      if (stData.status === "FINISHED") break;
      if (stData.status === "ERROR") return { ok: false, error: "Meta xử lý ảnh lỗi." };
    }

    const pubResp = UrlFetchApp.fetch("https://graph.threads.net/v1.0/" + userId + "/threads_publish", {
      method: "post",
      payload: {
        creation_id: createData.id,
        access_token: token
      },
      muteHttpExceptions: true
    });
    const pubData = JSON.parse(pubResp.getContentText() || "{}");
    if (!pubData.id) return { ok: false, error: "Publish ảnh lỗi: " + pubResp.getContentText() };
    return { ok: true, id: pubData.id };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function callGroqAsGemini(groqKey, model, promptText) {
  try {
    const resp = UrlFetchApp.fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "post",
      contentType: "application/json",
      headers: { "Authorization": "Bearer " + groqKey },
      payload: JSON.stringify({
        model: model,
        messages: [{ role: "user", content: promptText + "\n\nTrả về duy nhất 1 JSON object hợp lệ đúng theo các khóa được yêu cầu." }],
        response_format: { type: "json_object" },
        temperature: 0.75
      }),
      muteHttpExceptions: true
    });
    if (resp.getResponseCode() !== 200) return null;
    const data = JSON.parse(resp.getContentText());
    const content = data?.choices?.[0]?.message?.content;
    if (!content) return null;
    JSON.parse(content);
    return JSON.stringify({ candidates: [{ content: { parts: [{ text: content }] } }] });
  } catch (e) {
    return null;
  }
}

function fetchArticleText(url) {
  if (!url) return "";
  try {
    const resp = UrlFetchApp.fetch(url, {
      muteHttpExceptions: true,
      followRedirects: true,
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36" }
    });
    if (resp.getResponseCode() !== 200) return "";
    const html = resp.getContentText();
    const matches = html.match(/<p[^>]*>[\s\S]*?<\/p>/gi) || [];
    return matches
      .map((p) => p.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim())
      .filter((s) => s.length > 45)
      .join("\n")
      .slice(0, 3800);
  } catch (e) {
    return "";
  }
}

function testQuyen() {
  Logger.log(UrlFetchApp.fetch("https://www.google.com").getResponseCode());
}
