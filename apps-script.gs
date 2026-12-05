const SHEET_NAME = "NhatKy";

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow([
      "Thời gian",
      "Tiêu đề tin gốc",
      "Link gốc",
      "Mảnh 1 (Hook)",
      "Mảnh 2 (Phân tích)",
      "Mảnh 3 (Câu hỏi)",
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
    const start = Math.max(2, lastRow - 19);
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

  if (data.action === "gemini") {
    const fullText = fetchArticleText(data.articleUrl);
    if (fullText && data.payload?.contents?.[0]?.parts?.[0]?.text) {
      data.payload.contents[0].parts[0].text += "\n\nNỘI DUNG ĐẦY ĐỦ BÀI BÁO:\n" + fullText;
    }

    const cascade = [
      { provider: "gemini", model: "gemini-4-hydrogen" },
      { provider: "gemini", model: "gemini-3.6-flash" },
      { provider: "groq",   model: "openai/gpt-oss-120b" },
      { provider: "groq",   model: "qwen/qwen3.8-27b" },
      { provider: "gemini", model: "gemini-3.5-flash-lite" }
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
      Utilities.sleep(800);
    }

    return ContentService
      .createTextOutput(lastText)
      .setMimeType(ContentService.MimeType.JSON);
  }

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

function callGroqAsGemini(groqKey, model, promptText) {
  try {
    const jsonInstruction = '\n\nChỉ trả về duy nhất 1 JSON object hợp lệ gồm 5 khóa: "safe_to_post" (boolean), "reason" (string), "part1" (string), "part2" (string), "part3" (string).';
    const resp = UrlFetchApp.fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "post",
      contentType: "application/json",
      headers: { "Authorization": "Bearer " + groqKey },
      payload: JSON.stringify({
        model: model,
        messages: [{ role: "user", content: promptText + jsonInstruction }],
        response_format: { type: "json_object" },
        temperature: 0.7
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
