import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync, readFileSync } from "node:fs";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 8888);

loadDotEnv();

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

function loadDotEnv() {
  const envPath = join(root, ".env");
  if (!existsSync(envPath)) return;

  const lines = readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) continue;
    const [key, ...rest] = trimmed.split("=");
    if (!process.env[key]) process.env[key] = rest.join("=").trim();
  }
}

function sendJson(res, body, status = 200) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 150000) {
        req.destroy();
        reject(new Error("Request body too large"));
      }
    });
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
}

function normalizeStringList(value) {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item) => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 12);
}

function parseOutputText(data) {
  if (typeof data.output_text === "string") return data.output_text;
  const parts = data.output?.flatMap((item) => item.content || []) || [];
  const textPart = parts.find((part) => typeof part.text === "string");
  return textPart?.text || "";
}

async function recognizeResume(req, res) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    sendJson(res, { error: "Missing OPENAI_API_KEY." }, 500);
    return;
  }

  let resumeText = "";
  try {
    const body = JSON.parse(await readRequestBody(req));
    resumeText = String(body.resumeText || "").trim();
  } catch {
    sendJson(res, { error: "Invalid JSON body." }, 400);
    return;
  }

  if (!resumeText) {
    sendJson(res, { profile: { english: [], skills: [] } });
    return;
  }

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      authorization: `Bearer ${apiKey}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      input: [
        {
          role: "system",
          content: "你是用于招聘课程原型的简历信息抽取助手。只抽取简历文本明确出现的信息，不要猜测，不要添加评价。",
        },
        {
          role: "user",
          content: `请从下面简历中识别英语能力和技能工具，并返回 JSON。\n\n要求：\n1. english 数组只放明确的英语考试、证书、成绩或语言能力，例如“雅思 7.5”“CET-6 580”“托福 105”。\n2. skills 数组只放明确出现的软件、编程语言、数据分析工具或办公工具，例如 Python、Stata、SPSS、Excel、SQL、Tableau、Power BI、Figma。\n3. 没有识别到时返回空数组。\n\n简历文本：\n${resumeText.slice(0, 9000)}`,
        },
      ],
      text: {
        format: {
          type: "json_schema",
          name: "resume_profile",
          strict: true,
          schema: {
            type: "object",
            additionalProperties: false,
            properties: {
              english: { type: "array", items: { type: "string" } },
              skills: { type: "array", items: { type: "string" } },
            },
            required: ["english", "skills"],
          },
        },
      },
    }),
  });

  if (!response.ok) {
    sendJson(res, { error: "OpenAI request failed.", detail: await response.text() }, 502);
    return;
  }

  try {
    const data = await response.json();
    const parsed = JSON.parse(parseOutputText(data));
    sendJson(res, {
      profile: {
        english: normalizeStringList(parsed.english),
        skills: normalizeStringList(parsed.skills),
      },
    });
  } catch {
    sendJson(res, { error: "Could not parse OpenAI output." }, 502);
  }
}

async function serveStatic(req, res) {
  const url = new URL(req.url || "/", `http://localhost:${port}`);
  const requestedPath = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);
  const filePath = normalize(join(root, requestedPath));

  if (!filePath.startsWith(normalize(root))) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  try {
    const content = await readFile(filePath);
    res.writeHead(200, { "content-type": mimeTypes[extname(filePath)] || "application/octet-stream" });
    res.end(content);
  } catch {
    res.writeHead(404);
    res.end("Not found");
  }
}

const server = createServer(async (req, res) => {
  try {
    if (req.url?.startsWith("/api/recognize-resume")) {
      if (req.method !== "POST") {
        sendJson(res, { error: "Only POST requests are supported." }, 405);
        return;
      }
      await recognizeResume(req, res);
      return;
    }

    await serveStatic(req, res);
  } catch (error) {
    sendJson(res, { error: error.message || "Server error." }, 500);
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`TalentScope local server: http://localhost:${port}`);
});
