PORT ?= 8000
.DEFAULT_GOAL := help

.PHONY: help serve dev run open check test

help:
	@echo Comandos disponiveis para o Fruit Ninja:
	@echo   make serve   - Inicia servidor local em http://localhost:$(PORT) (ideal para webcam)
	@echo   make dev     - Alias para make serve
	@echo   make open    - Abre http://localhost:$(PORT) no navegador
	@echo   make check   - Verifica sintaxe do JS e correspondencia de IDs no HTML
	@echo   make test    - Alias para make check

serve:
	@echo Iniciando servidor em http://localhost:$(PORT) ...
	python -m http.server $(PORT)

dev: serve

run: serve

open:
	python -m webbrowser -t "http://localhost:$(PORT)"

check:
	node --check java.js
	node -e "const fs=require('fs');const html=fs.readFileSync('index.html','utf8');const js=fs.readFileSync('java.js','utf8');const ids=[...new Set([...js.matchAll(/getElementById\(\"([^\"]+)\"\)/g)].map(m=>m[1]))];const missing=ids.filter(id=>!html.includes('id=\"'+id+'\"'));if(missing.length){console.error('IDs ausentes no HTML:',missing);process.exit(1);}console.log('OK: sintaxe JS e '+ids.length+' IDs verificados.');"

test: check
