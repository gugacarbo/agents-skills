.PHONY: check\:fast check\:ci check\:release

# `just` cannot name recipes with `:`, so `check:*` aliases live here (colon escaped for GNU make).
check\:fast:
	just lint
	just test

check\:ci: check\:fast

check\:release:
	@echo 'check:release is a no-op on L0 (lab profile)'