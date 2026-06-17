declare const Netlify: {
  env: {
    get(name: string): string | undefined;
  };
};

type ResumeProfile = {
  english: string[];
  skills: string[];
};

const fallbackProfile: ResumeProfile = {
  english: [],
  skills: [],
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
    },
  });
}

function normalizeStringList(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item) => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 12);
}

function parseOutputText(data: any) {
  if (typeof data.output_text === "string") return data.output_text;
  const parts = data.output?.flatMap((item: any) => item.content || []) || [];
  const textPart = parts.find((part: any) => typeof part.text === "string");
  return textPart?.text || "";
}

export default async (req: Request) => {
  if (req.method !== "POST") {
    return jsonResponse({ error: "Only POST requests are supported." }, 405);
  }

  const apiKey = Netlify.env.get("OPENAI_API_KEY")?.trim();
  if (!apiKey) {
    return jsonResponse({ error: "Missing OPENAI_API_KEY." }, 500);
  }

  let resumeText = "";
  try {
    const body = await req.json();
    resumeText = String(body.resumeText || "").trim();
  } catch {
    return jsonResponse({ error: "Invalid JSON body." }, 400);
  }

  if (!resumeText) {
    return jsonResponse({ profile: fallbackProfile });
  }

  const clippedResume = resumeText.slice(0, 9000);
  const model = Netlify.env.get("OPENAI_MODEL") || "gpt-4.1-mini";

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model,
      input: [
        {
          role: "system",
          content:
            "你是用于招聘课程原型的简历信息抽取助手。只抽取简历文本明确出现的信息，不要猜测，不要添加评价。",
        },
        {
          role: "user",
          content: `请从下面简历中识别英语能力和技能工具，并返回 JSON。\n\n要求：\n1. english 数组只放明确的英语考试、证书、成绩或语言能力，例如“雅思 7.5”“CET-6 580”“托福 105”。\n2. skills 数组只放明确出现的软件、编程语言、数据分析工具或办公工具，例如 Python、Stata、SPSS、Excel、SQL、Tableau、Power BI、Figma。\n3. 没有识别到时返回空数组。\n\n简历文本：\n${clippedResume}`,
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
              english: {
                type: "array",
                items: { type: "string" },
              },
              skills: {
                type: "array",
                items: { type: "string" },
              },
            },
            required: ["english", "skills"],
          },
        },
      },
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    return jsonResponse({ error: "OpenAI request failed.", detail }, 502);
  }

  const data = await response.json();
  const outputText = parseOutputText(data);
  let parsed: ResumeProfile;
  try {
    parsed = JSON.parse(outputText);
  } catch {
    return jsonResponse({ error: "Could not parse OpenAI output." }, 502);
  }

  return jsonResponse({
    profile: {
      english: normalizeStringList(parsed.english),
      skills: normalizeStringList(parsed.skills),
    },
  });
};

export const config = {
  path: "/api/recognize-resume",
};
