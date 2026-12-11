#!/bin/bash
#
# Setup script for git hooks
# Run this script after cloning the repository to enable hooks

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

echo "🔧 Setting up git hooks for troysk.github.io..."
echo ""

if [ ! -d "$REPO_ROOT/.git" ]; then
    echo "❌ Error: Not a git repository"
    exit 1
fi

cd "$REPO_ROOT"
git config core.hooksPath .githooks
chmod +x .githooks/pre-commit

echo "✅ Git hooks configured successfully!"
echo ""
echo "The following hook is now active:"
echo ""
echo "  📋 pre-commit"
echo "     Runs before each commit (checks run on the host)"
echo "     • Bundle Install"
echo "     • Syntax checks (config.ru, javascripts/main.js, scripts/check-links.sh)"
echo "     • bundler-audit (known-CVE gate, blocking)"
echo "     • Outdated report (report-only, non-blocking)"
echo "     • Smoke tests (script/smoke.rb — Rack preview app)"
echo ""
echo "Requires: Ruby + Bundler and Node.js on the host."
echo "Bypass in an emergency with: git commit --no-verify"
