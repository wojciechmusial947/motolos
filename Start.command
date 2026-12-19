#!/bin/zsh
set -eu
cd "${0:A:h}"

# W tym środowisku osobny pakiet Node.js obsługuje natywne moduły Next.js.
runtime="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin"
if [[ -x "$runtime/node" ]]; then
  export PATH="$runtime:$PATH"
fi
if ! command -v node >/dev/null; then
  echo "Brakuje Node.js. Zainstaluj Node.js 24 LTS i spróbuj ponownie."
  exit 1
fi
if [[ ! -f node_modules/next/dist/bin/next ]]; then
  echo "W katalogu aplikacji uruchom najpierw pnpm install."
  exit 1
fi
export NEXT_TELEMETRY_DISABLED=1
echo "MotoLos – otwórz http://127.0.0.1:3000 w przeglądarce. Aby zakończyć, naciśnij Ctrl+C."
exec node node_modules/next/dist/bin/next dev --hostname 127.0.0.1
