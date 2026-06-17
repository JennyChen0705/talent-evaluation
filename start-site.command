#!/bin/zsh

set -e

cd "$(dirname "$0")"

SYSTEM_NODE="$(command -v node || true)"
CODEX_NODE="/Users/chenjianing/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node"

if [ -n "$SYSTEM_NODE" ]; then
  NODE_BIN="$SYSTEM_NODE"
elif [ -x "$CODEX_NODE" ]; then
  NODE_BIN="$CODEX_NODE"
else
  echo "没有找到 Node.js。请先安装 Node.js: https://nodejs.org"
  read -k 1 "?按任意键关闭..."
  exit 1
fi

if [ ! -f ".env" ]; then
  cp .env.example .env
  echo "已经创建 .env 文件。"
  echo "请把 .env 里的 OPENAI_API_KEY 改成你的真实 OpenAI API Key，然后重新双击本文件。"
  open -e .env
  read -k 1 "?修改保存后，按任意键关闭本窗口，再重新双击 start-site.command..."
  exit 0
fi

if grep -q "在这里填写你的OpenAI_API_Key" .env; then
  echo ".env 里还没有填写真实的 OpenAI API Key。"
  echo "请把 OPENAI_API_KEY= 后面的内容改成你的真实 key，然后重新双击本文件。"
  open -e .env
  read -k 1 "?修改保存后，按任意键关闭本窗口，再重新双击 start-site.command..."
  exit 0
fi

echo "正在启动 TalentScope 网站..."
echo "启动成功后请打开: http://localhost:8888"
echo "关闭本窗口会停止网站服务。"
echo ""

open "http://localhost:8888" >/dev/null 2>&1 || true
"$NODE_BIN" local-server.mjs

