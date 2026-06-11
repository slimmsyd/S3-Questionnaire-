// Vercel serverless function: receives a questionnaire submission and writes
// one page to the "S3 Questionnaires" Notion database, then returns the
// auto-incremented Response ID for the thank-you screen.
//
// Required env var (set in Vercel project settings):
//   NOTION_TOKEN        — Internal integration secret (starts with "ntn_" or "secret_")
// Optional env var:
//   NOTION_DATABASE_ID  — defaults to the S3 Questionnaires database below

const DEFAULT_DB_ID = "191dbff4-668c-4124-ab6c-8f8201618b93";
const NOTION_VERSION = "2022-06-28";

// answer-id -> Notion property name, grouped by Notion property type
const TEXT_FIELDS = {
  why: "Why Joined",
  where_extra: "Where Detail",
  building: "Building",
  industry_extra: "Industry Other",
  time: "Time Sink",
  bottleneck: "Bottleneck",
  ai_tools_extra: "AI Tools Other",
  ai_use: "AI Use",
  ai_stop: "AI Blocker",
  ai_wish: "AI Wish",
  hardest: "Content Hardest",
  tried: "Tried Before",
  discord: "Discord Tag"
};
const SELECT_FIELDS = {
  ai: "Uses AI",
  ai_pay: "AI Pay Tier",
  ai_stance: "AI Stance",
  content: "Creates Content",
  start: "Want To Start",
  solve: "Qualifier"
};
const MULTI_FIELDS = {
  where: "Where Now",
  industry: "Industry",
  ai_tools: "AI Tools",
  dist: "Distribution"
};

function richText(v) { return { rich_text: [{ text: { content: String(v).slice(0, 2000) } }] }; }
function title(v) { return { title: [{ text: { content: String(v).slice(0, 2000) } }] }; }
function nonEmpty(v) { return v != null && String(v).trim() !== ""; }

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const token = process.env.NOTION_TOKEN;
  if (!token) return res.status(500).json({ error: "NOTION_TOKEN not configured" });
  const dbId = process.env.NOTION_DATABASE_ID || DEFAULT_DB_ID;

  let body;
  try { body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {}); }
  catch (e) { return res.status(400).json({ error: "Invalid JSON" }); }

  const a = body.answers || {};
  const props = {};

  // Title — use the bottleneck (the strategic field), fall back to "why", then a default
  const summary = (nonEmpty(a.bottleneck) ? a.bottleneck : nonEmpty(a.why) ? a.why : "New response").toString().trim().slice(0, 80);
  props["Summary"] = title(summary);

  // Submitted At (date)
  if (nonEmpty(body.submittedAt)) props["Submitted At"] = { date: { start: body.submittedAt } };
  // User Agent (text)
  if (nonEmpty(body.userAgent)) props["User Agent"] = richText(body.userAgent);
  // Email (email property)
  if (nonEmpty(a.email)) props["Email"] = { email: String(a.email).trim() };

  // Text fields
  for (const id in TEXT_FIELDS) if (nonEmpty(a[id])) props[TEXT_FIELDS[id]] = richText(a[id]);
  // Single-select fields
  for (const id in SELECT_FIELDS) if (nonEmpty(a[id])) props[SELECT_FIELDS[id]] = { select: { name: String(a[id]) } };
  // Multi-select fields (arrays)
  for (const id in MULTI_FIELDS) {
    const arr = a[id];
    if (Array.isArray(arr) && arr.length) props[MULTI_FIELDS[id]] = { multi_select: arr.filter(nonEmpty).map(n => ({ name: String(n) })) };
  }

  try {
    const notionRes = await fetch("https://api.notion.com/v1/pages", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + token,
        "Notion-Version": NOTION_VERSION,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ parent: { database_id: dbId }, properties: props })
    });

    const json = await notionRes.json();
    if (!notionRes.ok) {
      console.error("Notion error", notionRes.status, json);
      return res.status(502).json({ error: "Notion write failed", detail: json && json.message });
    }

    // Read back the auto-incremented Response ID
    const uid = json.properties && json.properties["Response ID"] && json.properties["Response ID"].unique_id;
    let respNo = "RESPONSE № RECORDED";
    if (uid && typeof uid.number === "number") {
      const num = String(uid.number).padStart(4, "0");
      respNo = "RESPONSE № " + (uid.prefix ? uid.prefix + "-" : "") + num;
    }
    return res.status(200).json({ respNo: respNo, id: json.id });
  } catch (err) {
    console.error("Submit handler error", err);
    return res.status(502).json({ error: "Upstream request failed" });
  }
};
