# Short commands for the dashboard, which shows this wiki in the browser.
# They only call the launcher, sys42/dashboard.sh. This file belongs to atrium;
# Systems42 ships none, and a method sync does not touch it.
#
# Needs Docker or Podman; the launcher finds the one that runs.

.DEFAULT_GOAL := help
.PHONY: help dashboard down update

help:
	@echo "make dashboard  start the dashboard release that sys42/sys42.yaml names, opens your browser"
	@echo "make down       stop it"
	@echo "make update     name the newest dashboard release in sys42/sys42.yaml"

dashboard:
	./sys42/dashboard.sh

down:
	./sys42/dashboard.sh down

update:
	./sys42/dashboard.sh update
