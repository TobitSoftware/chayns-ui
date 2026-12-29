# ThemeScope · READY · 2026-12-16

The [specification](theme-scope-specification.md) records the verified Bodywork
references for Popup and the confirmed embedded typography update. The scope
inherits its font and uses the existing text-role ratios with M geometry.
Standalone density remains available through the baseline. Verify standalone
density, nested text roles and live host font changes in open portals in
Core/ThemeScope:Default and the token typography stories. No new motion or
open design review in this scope.

## TYPE-005 · READY · 2026-12-29

The user confirmed `--text` for normal text and `--accent` for headings in
embedded applications. Existing tokens apply in every color and accessibility
mode. Core/ThemeScope:HostTextColors checks them against host element colors.
