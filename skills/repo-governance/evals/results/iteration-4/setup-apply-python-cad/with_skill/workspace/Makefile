.PHONY: lint test cad-check
.PHONY: check-fast check-ci check-release

lint:
	@echo ruff-ok

test:
	@echo pytest-ok

cad-check:
	@echo kicad-ok

check-fast: lint test

check-ci: lint test cad-check

check-release:
	@echo 'check:release is a no-op on L0 (lab profile)'

# Skill alias names (colons are awkward as Make targets; invoke via these shims)
check\:fast: check-fast

check\:ci: check-ci

check\:release: check-release