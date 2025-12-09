.PHONY: run serve

PORT ?= 8000
SERVER_LOG ?= /tmp/svgalert-http.log

run:
	@python3 -m http.server $(PORT) >/dev/null 2>$(SERVER_LOG) &
	@echo "Serving on http://localhost:$(PORT) (log: $(SERVER_LOG))"
	@sleep 1
	@open "http://localhost:$(PORT)/svgalert.html"

serve:
	@echo "Serving on http://localhost:$(PORT) (Ctrl+C to stop)"
	@python3 -m http.server $(PORT)
