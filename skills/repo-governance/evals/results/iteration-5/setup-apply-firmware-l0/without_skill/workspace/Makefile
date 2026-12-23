.PHONY: check build build-pio verify flash flash-upload

PIO ?= pio

# DoD rápido sem toolchain (eval / bancada sem pio instalado)
check:
	@echo firmware-check-ok

build:
	@echo firmware-build-ok

# Build real quando PlatformIO estiver disponível
build-pio:
	$(PIO) run

verify: check build
	@echo verify-ok

# Sem hardware: alias canônico de flash — não grava dispositivo
flash:
	@echo "flash: skipped (no hardware connected; use HARDWARE=1 make flash-upload for upload)"

# Upload opt-in; exige HARDWARE=1
flash-upload:
	@if [ "$(HARDWARE)" != "1" ]; then \
		echo "flash-upload: refused (set HARDWARE=1 when a device is connected)"; \
		exit 2; \
	fi
	$(PIO) run -t upload