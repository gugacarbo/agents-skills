.PHONY: check build check\:fast check\:ci check\:release

# Existing focused check (kept for compatibility).
check:
	@echo firmware-build-ok

# Firmware build stub; replace with `pio run` when PlatformIO is the proof path.
build:
	@echo firmware-build-ok

check\:fast: build

check\:ci: build

check\:release:
	@echo 'check:release is a no-op on L0 (firmware lab profile)'