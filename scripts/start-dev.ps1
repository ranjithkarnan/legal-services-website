Set-Location -LiteralPath (Split-Path -Parent $PSScriptRoot)
node.exe node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5173
