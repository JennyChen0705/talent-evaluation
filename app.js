const modules = {
  ambition: {
    name: "抱负能量",
    color: "#f07c35",
    traits: ["成功愿望", "主动性", "竞争意识", "说服力", "决断力", "活力"],
  },
  thinking: {
    name: "思维模式",
    color: "#24b8b0",
    traits: ["创新性", "求知欲", "洞察力", "批判性", "前瞻性", "理性分析"],
  },
  emotion: {
    name: "情绪适应",
    color: "#f3aa26",
    traits: ["乐观性", "自我肯定", "变化适应", "情绪稳定", "抗压性", "恢复力"],
  },
  interpersonal: {
    name: "人际互动",
    color: "#74bf33",
    traits: ["乐群性", "同理心", "支持性", "信任感", "开放性", "谦逊度"],
  },
  execution: {
    name: "任务执行",
    color: "#3d8fe3",
    traits: ["责任感", "审慎性", "条理性", "规范意识", "独立性", "意志力"],
  },
};

const explanations = {
  成功愿望: ["愿意不断设置目标并追求更好结果。", "阶段性目标感需要被进一步激发。"],
  主动性: ["倾向于主动推进任务和发现机会。", "更适合在明确要求下开展工作。"],
  竞争意识: ["面对比较和挑战时容易被激励。", "不太依赖竞争氛围驱动自己。"],
  说服力: ["较愿意表达观点并推动他人接受方案。", "表达主张时可能更谨慎，需要更多证据支持。"],
  决断力: ["信息不完整时也能较快形成判断。", "做决定前倾向于反复确认，速度可能偏慢。"],
  活力: ["工作节奏感较强，愿意承担较多事项。", "更适合稳定节奏，长期高压下需关注状态。"],
  创新性: ["愿意提出新点子并尝试不同做法。", "更偏好成熟方法和可验证路径。"],
  求知欲: ["对新知识和新领域有较强探索兴趣。", "学习动力更依赖具体任务需要。"],
  洞察力: ["善于从现象中寻找规律和本质。", "分析问题时可能更关注表层线索。"],
  批判性: ["会主动识别漏洞并提出质疑。", "对信息的反向验证意识仍可加强。"],
  前瞻性: ["习惯从长期影响评估当前选择。", "更关注眼前任务，对长期变化关注较少。"],
  理性分析: ["倾向于依据事实和逻辑做判断。", "判断时可能更多受到经验或情绪影响。"],
  乐观性: ["面对不确定时通常保持积极预期。", "遇到阻力时容易先看到困难面。"],
  自我肯定: ["对自身能力和价值有较稳定判断。", "可能较容易受到外界评价影响。"],
  变化适应: ["愿意接受新环境和新任务。", "对频繁变化需要一定适应时间。"],
  情绪稳定: ["在冲突或压力中能保持较平稳反应。", "压力情境下情绪波动可能较明显。"],
  抗压性: ["能承受较高任务压力并维持产出。", "高压任务中需要更清晰的资源和支持。"],
  恢复力: ["受挫后能较快调整并重新投入。", "经历挫折后恢复节奏可能需要更多时间。"],
  乐群性: ["愿意与人互动并建立工作联系。", "更倾向保留独处空间，人际投入较克制。"],
  同理心: ["能关注他人感受和处境。", "处理问题时更偏任务视角，情绪识别可加强。"],
  支持性: ["愿意为团队成员提供帮助。", "优先关注自身职责边界。"],
  信任感: ["较容易相信伙伴并分配任务。", "合作中可能需要较多确认和验证。"],
  开放性: ["愿意接纳不同意见和反馈。", "面对相反观点时可能需要更多缓冲。"],
  谦逊度: ["能看见自身不足并持续修正。", "展示成果意识较强，需平衡倾听与表达。"],
  责任感: ["承诺后的事项会努力交付。", "责任边界需要被明确，避免遗漏。"],
  审慎性: ["做事考虑周全，重视风险。", "快速行动时可能忽视细节风险。"],
  条理性: ["习惯拆解任务并有序推进。", "多任务并行时可能需要外部工具辅助整理。"],
  规范意识: ["重视流程、规则和标准。", "在制度要求强的场景需进一步稳定执行。"],
  独立性: ["能坚持独立判断并自主推进。", "复杂任务中可能更依赖他人确认。"],
  意志力: ["遇到困难后不轻易放弃。", "持续受阻时需要阶段性反馈维持动力。"],
};

const scenarioQuestions = [
  {
    text: "你刚加入一个项目组，发现大家对任务优先级理解不一致，你会怎么做？",
    options: [
      { text: "先整理任务清单和时间节点，再和大家确认分工", traits: ["条理性", "责任感", "规范意识"] },
      { text: "观察团队目前的做法，先适应节奏再提出建议", traits: ["变化适应", "审慎性", "谦逊度"] },
      { text: "主动找关键成员沟通，推动大家达成一致", traits: ["主动性", "说服力", "开放性"] },
      { text: "先完成自己负责的部分，确保不影响整体进度", traits: ["独立性", "责任感", "意志力"] },
    ],
  },
  {
    text: "上级临时交给你一个不熟悉的新任务，截止时间很紧，你更可能怎么处理？",
    options: [
      { text: "快速拆解目标，先完成最关键的部分", traits: ["决断力", "条理性", "抗压性"] },
      { text: "主动查资料并请教有经验的人", traits: ["求知欲", "支持性", "开放性"] },
      { text: "先确认标准和风险，避免方向错误", traits: ["审慎性", "理性分析", "规范意识"] },
      { text: "接受挑战，把它当成提升自己的机会", traits: ["成功愿望", "乐观性", "活力"] },
    ],
  },
  {
    text: "团队讨论中，你发现一个方案看起来很受欢迎，但存在明显漏洞，你会怎么做？",
    options: [
      { text: "直接指出关键风险，并建议重新评估", traits: ["批判性", "决断力", "责任感"] },
      { text: "先收集数据，再用事实说明问题", traits: ["理性分析", "洞察力", "审慎性"] },
      { text: "换一种更温和的方式提醒大家关注风险", traits: ["同理心", "说服力", "情绪稳定"] },
      { text: "提出一个替代方案供大家比较", traits: ["创新性", "前瞻性", "主动性"] },
    ],
  },
  {
    text: "当多个任务同时推进，你通常会优先关注什么？",
    options: [
      { text: "交付期限和任务完成顺序", traits: ["条理性", "责任感", "规范意识"] },
      { text: "哪件事对最终结果影响最大", traits: ["前瞻性", "理性分析", "洞察力"] },
      { text: "团队成员之间是否衔接顺畅", traits: ["支持性", "乐群性", "信任感"] },
      { text: "有没有更高效或更有创意的做法", traits: ["创新性", "活力", "求知欲"] },
    ],
  },
  {
    text: "如果你提出的想法被同事否定，你会更倾向于？",
    options: [
      { text: "追问对方依据，判断是否需要调整", traits: ["开放性", "理性分析", "谦逊度"] },
      { text: "继续补充理由，争取让对方理解", traits: ["说服力", "竞争意识", "成功愿望"] },
      { text: "先放下情绪，再寻找可改进之处", traits: ["情绪稳定", "恢复力", "自我肯定"] },
      { text: "尝试提出一个折中版本", traits: ["同理心", "变化适应", "支持性"] },
    ],
  },
  {
    text: "面对一个没有标准答案的问题，你通常会先做什么？",
    options: [
      { text: "寻找相似案例，提炼可参考的方法", traits: ["求知欲", "洞察力", "理性分析"] },
      { text: "大胆提出假设，再逐步验证", traits: ["创新性", "决断力", "活力"] },
      { text: "评估长期影响，避免短期最优", traits: ["前瞻性", "审慎性", "责任感"] },
      { text: "听取不同人的看法，补足盲区", traits: ["开放性", "信任感", "乐群性"] },
    ],
  },
  {
    text: "如果项目出现突发变化，你更可能产生哪种反应？",
    options: [
      { text: "先稳定情绪，再重新安排任务", traits: ["情绪稳定", "抗压性", "条理性"] },
      { text: "把变化看作发现新机会的窗口", traits: ["乐观性", "变化适应", "创新性"] },
      { text: "提醒团队重新确认风险和边界", traits: ["审慎性", "规范意识", "责任感"] },
      { text: "主动承担一部分不确定工作", traits: ["主动性", "意志力", "独立性"] },
    ],
  },
  {
    text: "你在团队合作中通常更看重什么？",
    options: [
      { text: "彼此信任，减少不必要的反复确认", traits: ["信任感", "支持性", "乐群性"] },
      { text: "分工明确，每个人对结果负责", traits: ["责任感", "规范意识", "条理性"] },
      { text: "沟通开放，可以直接表达不同观点", traits: ["开放性", "说服力", "批判性"] },
      { text: "尊重每个人的节奏和感受", traits: ["同理心", "谦逊度", "情绪稳定"] },
    ],
  },
  {
    text: "当你需要学习一个新工具时，你更像哪一种状态？",
    options: [
      { text: "先系统看教程，再按步骤练习", traits: ["求知欲", "条理性", "规范意识"] },
      { text: "直接上手试，边用边摸索", traits: ["活力", "变化适应", "创新性"] },
      { text: "先判断它能解决什么实际问题", traits: ["理性分析", "洞察力", "前瞻性"] },
      { text: "找熟悉的人交流经验，少走弯路", traits: ["乐群性", "支持性", "开放性"] },
    ],
  },
  {
    text: "如果你发现自己落后于计划，你会优先采取什么行动？",
    options: [
      { text: "重新排序任务，压缩不关键环节", traits: ["条理性", "决断力", "抗压性"] },
      { text: "主动告知相关人并同步调整预期", traits: ["责任感", "开放性", "信任感"] },
      { text: "延长投入时间，尽力追上进度", traits: ["意志力", "成功愿望", "活力"] },
      { text: "复盘原因，避免后续再次发生", traits: ["审慎性", "洞察力", "谦逊度"] },
    ],
  },
  {
    text: "在一个竞争明显的环境里，你通常会？",
    options: [
      { text: "被激发出更强动力，争取更好结果", traits: ["竞争意识", "成功愿望", "活力"] },
      { text: "保持自己的节奏，稳定完成目标", traits: ["情绪稳定", "责任感", "意志力"] },
      { text: "观察优秀的人如何做，并吸收经验", traits: ["求知欲", "谦逊度", "洞察力"] },
      { text: "更关注合作空间，避免无效内耗", traits: ["支持性", "同理心", "信任感"] },
    ],
  },
  {
    text: "当你负责一项对外展示任务时，你会更关注？",
    options: [
      { text: "内容是否清晰、有逻辑、有证据", traits: ["理性分析", "条理性", "审慎性"] },
      { text: "能否让听众愿意接受和行动", traits: ["说服力", "开放性", "乐群性"] },
      { text: "呈现方式是否有亮点和记忆点", traits: ["创新性", "活力", "成功愿望"] },
      { text: "是否符合组织规范和交付要求", traits: ["规范意识", "责任感", "审慎性"] },
    ],
  },
];

const forcedGroups = [
  ["行事干脆果断", "乐于与人交往", "行事颇有远见", "遵循流程规范"],
  ["喜欢探索新知", "重视他人感受", "目标感很强", "做事谨慎周全"],
  ["善于提出创意", "遇压保持稳定", "愿意主动承担", "习惯独立思考"],
  ["关注长期价值", "愿意支持伙伴", "追求高标准", "喜欢清晰秩序"],
  ["敢于表达主张", "容易信任他人", "能快速恢复状态", "善于发现问题"],
  ["享受热闹合作", "重视事实证据", "愿意挑战自己", "能够接受变化"],
  ["做事有责任心", "看重自我提升", "愿意听取反馈", "喜欢竞争氛围"],
  ["能坚持到最后", "善于理解他人", "喜欢打破常规", "做决定前会验证"],
  ["保持积极预期", "善于推动他人", "擅长归纳整理", "不轻易随大流"],
  ["愿意尝试未知", "注意流程边界", "能看见本质", "乐于分享资源"],
];

const wordTraitMap = {
  行事干脆果断: ["决断力", "主动性"],
  乐于与人交往: ["乐群性", "开放性"],
  行事颇有远见: ["前瞻性", "洞察力"],
  遵循流程规范: ["规范意识", "审慎性"],
  喜欢探索新知: ["求知欲", "创新性"],
  重视他人感受: ["同理心", "支持性"],
  目标感很强: ["成功愿望", "意志力"],
  做事谨慎周全: ["审慎性", "理性分析"],
  善于提出创意: ["创新性", "活力"],
  遇压保持稳定: ["抗压性", "情绪稳定"],
  愿意主动承担: ["主动性", "责任感"],
  习惯独立思考: ["独立性", "批判性"],
  关注长期价值: ["前瞻性", "责任感"],
  愿意支持伙伴: ["支持性", "信任感"],
  追求高标准: ["成功愿望", "竞争意识"],
  喜欢清晰秩序: ["条理性", "规范意识"],
  敢于表达主张: ["说服力", "决断力"],
  容易信任他人: ["信任感", "乐群性"],
  能快速恢复状态: ["恢复力", "乐观性"],
  善于发现问题: ["批判性", "洞察力"],
  享受热闹合作: ["乐群性", "活力"],
  重视事实证据: ["理性分析", "审慎性"],
  愿意挑战自己: ["竞争意识", "成功愿望"],
  能够接受变化: ["变化适应", "开放性"],
  做事有责任心: ["责任感", "意志力"],
  看重自我提升: ["求知欲", "自我肯定"],
  愿意听取反馈: ["开放性", "谦逊度"],
  喜欢竞争氛围: ["竞争意识", "活力"],
  能坚持到最后: ["意志力", "抗压性"],
  善于理解他人: ["同理心", "支持性"],
  喜欢打破常规: ["创新性", "变化适应"],
  做决定前会验证: ["审慎性", "理性分析"],
  保持积极预期: ["乐观性", "恢复力"],
  善于推动他人: ["说服力", "主动性"],
  擅长归纳整理: ["条理性", "洞察力"],
  不轻易随大流: ["独立性", "批判性"],
  愿意尝试未知: ["变化适应", "求知欲"],
  注意流程边界: ["规范意识", "责任感"],
  能看见本质: ["洞察力", "理性分析"],
  乐于分享资源: ["支持性", "信任感"],
};

const state = {
  step: "intro",
  scenarioAnswers: Array(scenarioQuestions.length).fill(null),
  forcedAnswers: forcedGroups.map(() => ({ most: null, least: null })),
  report: null,
};

const statusText = {
  intro: "测评未开始",
  resume: "填写简历信息",
  scenario: "情境题进行中",
  forced: "词语题进行中",
  loading: "正在生成报告",
  report: "报告已生成",
};

function $(selector) {
  return document.querySelector(selector);
}

function clamp(value, min = 1, max = 10) {
  return Math.max(min, Math.min(max, value));
}

function showStep(step) {
  state.step = step;
  document.querySelectorAll(".step-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.step === step);
  });
  $("#statusPill").textContent = statusText[step];
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderScenarioQuestions() {
  const list = $("#scenarioList");
  list.innerHTML = scenarioQuestions
    .map(
      (question, index) => `
        <article class="question-card" data-question="${index}">
          <h3>${index + 1}. ${question.text}</h3>
          <div class="options-grid">
            ${question.options
              .map(
                (option, optionIndex) => `
                  <button class="option-btn ${state.scenarioAnswers[index] === optionIndex ? "selected" : ""}"
                    data-scenario="${index}" data-option="${optionIndex}">
                    ${option.text}
                  </button>
                `,
              )
              .join("")}
          </div>
        </article>
      `,
    )
    .join("");
  updateScenarioProgress();
}

function renderForcedQuestions() {
  const list = $("#forcedList");
  list.innerHTML = forcedGroups
    .map(
      (group, groupIndex) => `
        <article class="forced-card" data-forced="${groupIndex}">
          <h3>${groupIndex + 1}. 请选择一个最符合你、一个最不符合你的描述</h3>
          <div class="forced-words">
            ${group
              .map((word) => {
                const answer = state.forcedAnswers[groupIndex];
                return `
                  <div class="word-choice">
                    <strong>${word}</strong>
                    <div class="word-actions">
                      <button class="mini-btn most ${answer.most === word ? "active" : ""}"
                        data-forced-action="most" data-group="${groupIndex}" data-word="${word}">最符合</button>
                      <button class="mini-btn least ${answer.least === word ? "active" : ""}"
                        data-forced-action="least" data-group="${groupIndex}" data-word="${word}">最不符合</button>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </article>
      `,
    )
    .join("");
  updateForcedProgress();
}

function updateScenarioProgress() {
  const done = state.scenarioAnswers.filter((answer) => answer !== null).length;
  $("#scenarioProgress").style.width = `${(done / scenarioQuestions.length) * 100}%`;
  $("#scenarioCount").textContent = `${done} / ${scenarioQuestions.length}`;
}

function updateForcedProgress() {
  const done = state.forcedAnswers.filter((answer) => answer.most && answer.least && answer.most !== answer.least).length;
  $("#forcedProgress").style.width = `${(done / forcedGroups.length) * 100}%`;
  $("#forcedCount").textContent = `${done} / ${forcedGroups.length}`;
}

function getEmptyScores() {
  const scores = {};
  Object.values(modules).forEach((module) => {
    module.traits.forEach((trait) => {
      scores[trait] = 5;
    });
  });
  return scores;
}

function addTraits(scores, traits, amount) {
  traits.forEach((trait) => {
    scores[trait] = clamp((scores[trait] || 5) + amount);
  });
}

function uniqueList(items) {
  return [...new Set(items.filter(Boolean))];
}

function splitResumeSentences(text) {
  return text
    .replace(/\r/g, "\n")
    .split(/[。；;\n]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function extractInternships(text) {
  const fragments = splitResumeSentences(text)
    .filter((sentence) => /(实习|担任|任职|岗位|工作经历|经历)/.test(sentence))
    .flatMap((sentence) => sentence.split(/[，,]/).map((part) => part.trim()).filter(Boolean));
  const sentences = splitResumeSentences(text).filter((sentence) => /(实习|担任|任职|岗位|工作经历|经历)/.test(sentence));
  const candidates = sentences.length ? sentences : fragments;
  const internships = [];
  const roleWords = [
    "人力资源实习生",
    "招聘实习生",
    "培训实习生",
    "运营实习生",
    "产品实习生",
    "数据分析实习生",
    "项目执行助理",
    "人力资源助理",
    "招聘助理",
    "实习生",
    "助理",
    "专员",
  ];

  candidates.forEach((sentence) => {
    let company = "未明确公司";
    let position = "未明确职务";
    const companyPatterns = [
      /(?:在|于|就职于|实习于)([^，,。；;\n]{2,32}?(?:公司|集团|银行|事务所|咨询|科技|互联网|部门|中心|团队))/,
      /([^，,。；;\n]{2,32}?(?:公司|集团|银行|事务所|咨询|科技|互联网))(?:[^，,。；;\n]{0,12})(?:实习|任职|工作)/,
      /(?:在|于)([^，,。；;\n]{2,24}?)(?:实习|担任|任职|工作)/,
    ];
    const positionPatterns = [
      /(?:担任|任职|作为|岗位为|职位为|职务为)([^，,。；;\n]{2,24})/,
      /([^，,。；;\n]{2,24}?(?:实习生|助理|专员|运营|顾问|分析师|管培生))/,
    ];
    const departmentMatch = sentence.match(/([^，,。；;]{2,14}(?:部门|中心|团队))/);
    const companyMatch = companyPatterns.map((pattern) => sentence.match(pattern)).find(Boolean);
    const positionMatch = positionPatterns.map((pattern) => sentence.match(pattern)).find(Boolean);

    if (companyMatch) company = cleanCompany(companyMatch[1]);
    if (positionMatch) position = positionMatch[1];
    else if (departmentMatch) position = `${departmentMatch[1]}实习生`;
    else {
      const roleHit = roleWords.find((word) => sentence.includes(word));
      if (roleHit) position = roleHit.includes("实习") ? roleHit : `${roleHit}相关岗位`;
    }

    internships.push({
      company,
      position,
      detail: sentence.length > 52 ? `${sentence.slice(0, 52)}...` : sentence,
    });
  });

  return dedupeInternships(internships).slice(0, 3);
}

function cleanCompany(company) {
  return company
    .replace(/^曾?在/, "")
    .replace(/^(曾|于)/, "")
    .replace(/(人力资源|招聘|运营|产品|数据分析|市场|财务|行政|法务)?部门$/, "")
    .replace(/(部门|中心|团队)$/, "")
    .trim();
}

function dedupeInternships(items) {
  const seen = new Set();
  return items.filter((item) => {
    const key = `${item.company}-${item.position}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return item.company !== "未明确公司" || item.position !== "未明确职务";
  });
}

function fallbackInternships(text) {
  if (!/实习|担任|任职/.test(text)) return [];
  const positionMatch = text.match(/(?:担任|任职|作为|岗位为)([^，,。；;]{2,18})/);
  const companyMatch = text.match(/(?:在|于)([^，,。；;]{2,20}?)(?:部门|实习|担任|任职)/);
  return [
    {
      company: companyMatch ? companyMatch[1].replace(/(人力资源|招聘|运营|产品|数据分析)$/, "") : "简历提及的实习单位",
      position: positionMatch ? positionMatch[1] : "实习生",
      detail: "根据简历中的实习、任职或担任经历识别",
    },
  ];
}

function extractEnglishAbility(text) {
  const items = [];
  const patterns = [
    { label: "雅思", regex: /(?:雅思|IELTS)[:：]?\s*(\d(?:\.\d)?)/gi },
    { label: "托福", regex: /(?:托福|TOEFL)[:：]?\s*(\d{2,3})/gi },
    { label: "CET-6", regex: /(?:CET-6|六级|英语六级)[:：]?\s*(\d{3})?/gi },
    { label: "CET-4", regex: /(?:CET-4|四级|英语四级)[:：]?\s*(\d{3})?/gi },
    { label: "TEM-8", regex: /(?:TEM-8|专八|英语专业八级)[:：]?\s*(\d{2,3})?/gi },
  ];

  patterns.forEach(({ label, regex }) => {
    let match;
    while ((match = regex.exec(text)) !== null) {
      items.push(match[1] ? `${label} ${match[1]}` : label);
    }
  });

  if (/英文|英语|双语/.test(text) && items.length === 0) {
    items.push("简历提及英语能力，但未识别到具体分数");
  }

  return uniqueList(items);
}

function extractSkills(text) {
  const skillNames = [
    "Python",
    "Stata",
    "SPSS",
    "Excel",
    "SQL",
    "R",
    "Tableau",
    "Power BI",
    "Word",
    "PowerPoint",
    "PPT",
    "问卷星",
    "可视化",
    "数据分析",
    "Photoshop",
    "Figma",
  ];
  const lower = text.toLowerCase();
  return skillNames.filter((skill) => lower.includes(skill.toLowerCase()));
}

function extractResumeProfile(text) {
  return {
    english: extractEnglishAbility(text),
    skills: extractSkills(text),
  };
}

function analyzeResume() {
  const role = $("#targetRole").value.trim();
  const text = $("#resumeText").value.trim();
  const lower = `${role} ${text}`.toLowerCase();
  const keywordGroups = [
    ["人力", "招聘", "培训", "绩效", "薪酬", "员工关系", "hr"],
    ["运营", "活动", "用户", "社群", "数据", "增长", "内容"],
    ["产品", "需求", "原型", "调研", "竞品", "prd", "用户体验"],
    ["项目", "协调", "沟通", "推进", "复盘", "汇报"],
    ["excel", "python", "spss", "数据分析", "问卷", "可视化"],
  ];
  const hitCount = keywordGroups.reduce(
    (total, group) => total + group.filter((keyword) => lower.includes(keyword)).length,
    0,
  );
  const lengthScore = text.length > 500 ? 12 : text.length > 220 ? 8 : text.length > 60 ? 4 : 0;
  const roleScore = role && text.includes(role.slice(0, 2)) ? 8 : 0;
  const match = clamp(48 + hitCount * 4 + lengthScore + roleScore, 35, 96);
  return {
    role: role || "目标岗位",
    name: $("#candidateName").value.trim() || "候选者",
    text,
    match: Math.round(match),
    hitCount,
    profile: extractResumeProfile(text),
  };
}

function buildReport() {
  const scores = getEmptyScores();
  state.scenarioAnswers.forEach((answer, index) => {
    if (answer !== null) {
      addTraits(scores, scenarioQuestions[index].options[answer].traits, 0.9);
    }
  });
  state.forcedAnswers.forEach((answer) => {
    if (answer.most && wordTraitMap[answer.most]) addTraits(scores, wordTraitMap[answer.most], 1.05);
    if (answer.least && wordTraitMap[answer.least]) addTraits(scores, wordTraitMap[answer.least], -0.8);
  });

  Object.keys(scores).forEach((trait) => {
    scores[trait] = Number(clamp(scores[trait] + (Math.random() * 0.6 - 0.3)).toFixed(1));
  });

  const moduleScores = {};
  Object.entries(modules).forEach(([key, module]) => {
    const average = module.traits.reduce((sum, trait) => sum + scores[trait], 0) / module.traits.length;
    moduleScores[key] = Number(average.toFixed(1));
  });

  const resume = analyzeResume();
  const moduleAverage =
    Object.values(moduleScores).reduce((sum, score) => sum + score, 0) / Object.values(moduleScores).length;
  const overall = Math.round(moduleAverage * 7 + resume.match * 0.3);
  const sortedTraits = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const highTraits = sortedTraits.slice(0, 5);
  const lowTraits = sortedTraits.slice(-4);
  const topModules = Object.entries(moduleScores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([key]) => modules[key].name);

  return {
    scores,
    moduleScores,
    resume,
    overall,
    highTraits,
    lowTraits,
    topModules,
    summary: createSummary(resume, highTraits, lowTraits, topModules),
  };
}

function createSummary(resume, highTraits, lowTraits, topModules) {
  const strengths = highTraits
    .slice(0, 3)
    .map(([trait]) => trait)
    .join("、");
  const watch = lowTraits
    .slice(0, 2)
    .map(([trait]) => trait)
    .join("、");
  return `${resume.name}整体呈现出较明显的${topModules.join("与")}优势，${strengths}表现较突出，适合在目标清晰、反馈及时且允许持续学习的环境中发挥价值。结合简历与测评结果，其对${resume.role}的适配度具有一定参考价值。后续可重点关注${watch}相关情境下的表现，通过结构化面试进一步验证真实工作习惯。`;
}

function traitLabel(score) {
  if (score >= 7.5) return "高表现";
  if (score >= 5.5) return "稳定表现";
  return "发展项";
}

function renderLineChart(report) {
  const svg = $("#lineChart");
  const entries = Object.entries(report.moduleScores);
  const width = 760;
  const height = 280;
  const padding = { left: 58, right: 36, top: 28, bottom: 62 };
  const innerWidth = width - padding.left - padding.right;
  const innerHeight = height - padding.top - padding.bottom;
  const points = entries.map(([key, score], index) => {
    const x = padding.left + (innerWidth / (entries.length - 1)) * index;
    const y = padding.top + innerHeight - (score / 10) * innerHeight;
    return { key, score, x, y };
  });
  const path = points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ");
  svg.innerHTML = `
    <line x1="${padding.left}" y1="${padding.top}" x2="${padding.left}" y2="${height - padding.bottom}" stroke="#dfe8ee" />
    <line x1="${padding.left}" y1="${height - padding.bottom}" x2="${width - padding.right}" y2="${height - padding.bottom}" stroke="#dfe8ee" />
    ${[2, 4, 6, 8, 10]
      .map((tick) => {
        const y = padding.top + innerHeight - (tick / 10) * innerHeight;
        return `<line x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}" stroke="#edf1f3" />
          <text x="24" y="${y + 5}" font-size="13" fill="#627181">${tick}</text>`;
      })
      .join("")}
    <path d="${path}" fill="none" stroke="#24b8b0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
    ${points
      .map(
        (point) => `
          <circle cx="${point.x}" cy="${point.y}" r="8" fill="#fff" stroke="${modules[point.key].color}" stroke-width="4" />
          <text x="${point.x}" y="${point.y - 16}" text-anchor="middle" font-size="16" font-weight="800" fill="#17212b">${point.score}</text>
          <text x="${point.x}" y="${height - 28}" text-anchor="middle" font-size="16" font-weight="800" fill="${modules[point.key].color}">${modules[point.key].name}</text>
        `,
      )
      .join("")}
  `;
}

function renderCandidateReport(report) {
  $("#reportTitle").textContent = `${report.resume.name}的人才全景评估报告`;
  $("#reportSummary").textContent = report.summary;
  $("#overallScore").textContent = report.overall;
  $("#traitTags").innerHTML = report.highTraits
    .map(([trait, score]) => `<span class="tag">${trait} ${score}</span>`)
    .join("");
  $("#fitList").innerHTML = [
    `适合${report.resume.role}中目标明确、节奏清晰的任务场景。`,
    "适合需要持续跟进、信息整理、跨部门协作的工作环境。",
    "在给予阶段性反馈和成长空间时，潜力更容易被激发。",
  ]
    .map((item) => `<li>${item}</li>`)
    .join("");
  renderLineChart(report);
  renderResumeProfile(report.resume.profile);
  renderModuleDetails(report);
}

function renderResumeProfile(profile) {
  $("#englishList").innerHTML = profile.english.length
    ? profile.english
        .map(
          (item) => `
            <div class="resume-item">
              <strong>${item}</strong>
              <span>来自简历中的语言能力描述</span>
            </div>
          `,
        )
        .join("")
    : `<p class="resume-empty">未在简历中识别到明确英语成绩。</p>`;

  $("#skillList").innerHTML = profile.skills.length
    ? profile.skills.map((skill) => `<span class="skill-chip">${skill}</span>`).join("")
    : `<p class="resume-empty">未在简历中识别到明确技能工具。</p>`;
}

function renderModuleDetails(report) {
  $("#moduleDetails").innerHTML = Object.entries(modules)
    .map(([key, module]) => {
      const traits = module.traits.map((trait) => [trait, report.scores[trait]]);
      const explanationsHtml = traits
        .map(([trait, score]) => {
          const isLow = score < 5.5;
          return `
            <div class="explain-item ${isLow ? "low" : ""}">
              <h4>${trait}</h4>
              <p>${explanations[trait][isLow ? 1 : 0]}</p>
            </div>
          `;
        })
        .join("");
      return `
        <article class="module-card">
          <div class="module-header">
            <div>
              <h3>${module.name}</h3>
              <p>${module.traits.join(" / ")}</p>
            </div>
            <div class="module-score" style="background:${module.color}">${report.moduleScores[key]}</div>
          </div>
          <div class="subtrait-list">
            <div class="bar-list">
              ${traits
                .map(
                  ([trait, score]) => `
                    <div class="bar-row">
                      <strong>${trait}</strong>
                      <div class="bar-track"><span class="${score < 5.5 ? "low" : ""}" style="width:${score * 10}%"></span></div>
                      <b>${score}</b>
                    </div>
                  `,
                )
                .join("")}
            </div>
            <div class="explain-grid">${explanationsHtml}</div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderReport(report) {
  renderCandidateReport(report);
}

function validateScenario() {
  const firstMissing = state.scenarioAnswers.findIndex((answer) => answer === null);
  if (firstMissing === -1) return true;
  const card = document.querySelector(`[data-question="${firstMissing}"]`);
  card.classList.add("invalid");
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(() => card.classList.remove("invalid"), 1200);
  return false;
}

function validateForced() {
  const firstMissing = state.forcedAnswers.findIndex((answer) => !answer.most || !answer.least || answer.most === answer.least);
  if (firstMissing === -1) return true;
  const card = document.querySelector(`[data-forced="${firstMissing}"]`);
  card.classList.add("invalid");
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(() => card.classList.remove("invalid"), 1200);
  return false;
}

function fillDemo() {
  $("#targetRole").value = "人力资源专员";
  $("#candidateName").value = "陈同学";
  $("#resumeText").value =
    "本科人力资源管理专业，曾在互联网公司人力资源部门实习三个月，担任人力资源实习生，参与招聘信息发布、简历初筛、面试邀约与候选人沟通。曾在校园招聘项目中担任项目执行助理，负责签到表、面试反馈表和候选人信息维护。英语能力：雅思 7.5。熟悉 Excel、Python、Stata、SPSS 数据整理和问卷分析，曾在课程项目中完成员工培训需求调研，使用问卷收集数据并输出汇报。具备较强沟通意识、责任感和学习主动性。";
  state.scenarioAnswers = [0, 1, 2, 0, 0, 3, 1, 0, 3, 1, 2, 1];
  state.forcedAnswers = forcedGroups.map((group, index) => ({
    most: group[index % 4],
    least: group[(index + 2) % 4],
  }));
  renderScenarioQuestions();
  renderForcedQuestions();
  showStep("resume");
}

function bindEvents() {
  document.addEventListener("click", (event) => {
    const next = event.target.closest("[data-next]");
    const prev = event.target.closest("[data-prev]");
    const scenario = event.target.closest("[data-scenario]");
    const forced = event.target.closest("[data-forced-action]");

    if (next) {
      if (next.dataset.next === "forced" && !validateScenario()) return;
      showStep(next.dataset.next);
    }
    if (prev) showStep(prev.dataset.prev);
    if (scenario) {
      const questionIndex = Number(scenario.dataset.scenario);
      state.scenarioAnswers[questionIndex] = Number(scenario.dataset.option);
      renderScenarioQuestions();
    }
    if (forced) {
      const groupIndex = Number(forced.dataset.group);
      const word = forced.dataset.word;
      const action = forced.dataset.forcedAction;
      if (action === "most") {
        state.forcedAnswers[groupIndex].most = state.forcedAnswers[groupIndex].most === word ? null : word;
        if (state.forcedAnswers[groupIndex].least === word) state.forcedAnswers[groupIndex].least = null;
      } else {
        state.forcedAnswers[groupIndex].least = state.forcedAnswers[groupIndex].least === word ? null : word;
        if (state.forcedAnswers[groupIndex].most === word) state.forcedAnswers[groupIndex].most = null;
      }
      renderForcedQuestions();
    }
  });

  $("#fillDemoBtn").addEventListener("click", fillDemo);
  $("#generateBtn").addEventListener("click", () => {
    if (!validateForced()) return;
    showStep("loading");
    const messages = ["识别简历关键词与岗位相关性...", "计算五大模块与 30 个子维度分数...", "生成全景人才画像报告..."];
    let index = 0;
    $("#loadingText").textContent = messages[index];
    const timer = setInterval(() => {
      index += 1;
      $("#loadingText").textContent = messages[index] || messages[messages.length - 1];
    }, 650);
    setTimeout(() => {
      clearInterval(timer);
      state.report = buildReport();
      renderReport(state.report);
      showStep("report");
    }, 1900);
  });
  $("#restartBtn").addEventListener("click", () => {
    state.scenarioAnswers = Array(scenarioQuestions.length).fill(null);
    state.forcedAnswers = forcedGroups.map(() => ({ most: null, least: null }));
    renderScenarioQuestions();
    renderForcedQuestions();
    showStep("intro");
  });
  $("#printBtn").addEventListener("click", () => window.print());
  $("#resumeFile").addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (!file || file.type !== "text/plain") return;
    const reader = new FileReader();
    reader.onload = () => {
      $("#resumeText").value = reader.result;
    };
    reader.readAsText(file);
  });
}

renderScenarioQuestions();
renderForcedQuestions();
bindEvents();
