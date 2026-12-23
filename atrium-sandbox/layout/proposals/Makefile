# Layout proposals for isaqb.org: atrium#12 (proposals) and atrium#18 (comparison dashboard).
# Run `make help` for the targets.

CONTENT_DIR ?= ../../../sandbox/existing-site-2612
CONTENT_REPO ?= https://forgejo.isaqb.org/atrium/isaqb-org-site-content-for-migration.git
IMAGE ?= isaqb-proposals
PORT ?= 8080
NAME ?= isaqb-proposals

export CONTENT_DIR

.PHONY: help content install dev build preview up down logs open check links zip clean

help: ## List the targets
	@grep -E '^[a-z-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  make %-9s %s\n", $$1, $$2}'

content: ## Clone the private isaqb.org snapshot into CONTENT_DIR (needs an account on forgejo.isaqb.org)
	@if [ -f "$(CONTENT_DIR)/content/pages/index.md" ]; then echo "snapshot present: $(CONTENT_DIR)"; \
	else git clone $(CONTENT_REPO) "$(CONTENT_DIR)"; fi

up: content ## Build the Docker image and serve everything at http://localhost:$(PORT)/
	docker build --build-context content="$$(cd "$(CONTENT_DIR)" && pwd -P)" -t $(IMAGE) .
	-docker rm -f $(NAME) >/dev/null 2>&1
	docker run -d --name $(NAME) -p $(PORT):80 $(IMAGE)
	@echo "Proposals: http://localhost:$(PORT)/"

down: ## Stop and remove the container
	-docker rm -f $(NAME)

logs: ## Follow the container's log
	docker logs -f $(NAME)

open: ## Open the dashboard in the browser
	open http://localhost:$(PORT)/ 2>/dev/null || xdg-open http://localhost:$(PORT)/

install: ## Install the Node dependencies (local development without Docker, Node 22+)
	npm ci

dev: content ## Run the Astro dev server with live reload
	npm run dev

build: content ## Build the static site into dist/
	npm run build

preview: build ## Serve dist/ locally
	npm run preview

check: ## Type-check the Astro project
	npx astro check

links: build ## Build, then check every internal link and asset in dist/
	node scripts/check-links.mjs

zip: ## Build afresh, check the links, and pack isaqb-prototype.zip for Netlify Drop
	rm -rf ./dist ./node_modules/.astro
	$(MAKE) links
	node scripts/pack.mjs

clean: ## Delete build output and the copied snapshot assets
	rm -rf ./dist ./.astro ./.pack ./public/assets ./isaqb-prototype.zip
