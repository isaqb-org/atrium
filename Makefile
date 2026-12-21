# Short commands for the dashboard, which shows this wiki in the browser, and
# for the iSAQB brand guide. The dashboard commands only call the launcher,
# sys42/dashboard.sh, and need Docker or Podman. This file belongs to atrium;
# Systems42 ships none, and a method sync does not touch it.

.DEFAULT_GOAL := help
SITE ?= ../isaqb.org-site

.PHONY: help dashboard down update brand-guide site-guides

help:
	@echo "make dashboard  start the dashboard release that sys42/sys42.yaml names, opens your browser"
	@echo "make down       stop it"
	@echo "make update     name the newest dashboard release in sys42/sys42.yaml"
	@echo "make brand-guide  build the iSAQB brand guide, its tokens and its PDF into isaqb-brand-guide/dist/"
	@echo "make site-guides  copy the Astro guide from the site repository (SITE=path) into site-guides/"

dashboard:
	./sys42/dashboard.sh

down:
	./sys42/dashboard.sh down

update:
	./sys42/dashboard.sh update

brand-guide:
	python3 isaqb-brand-guide/build.py --pdf

site-guides:
	cp $(SITE)/docs/working-with-astro.md site-guides/
	git -C $(SITE) log -1 --format='Copied from isaqb.org-site commit %h of %cs' -- docs/working-with-astro.md > site-guides/SOURCE
