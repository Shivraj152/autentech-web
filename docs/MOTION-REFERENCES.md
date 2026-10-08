# Lumavane Motion References & Tuning Log (§22.3)

This document is the designated workspace for founders to log desired physical motion tweaks with numeric intent.

## Instructions
When tuning motion:
1. Open the local dev environment with `?debug=motion`.
2. Adjust spring stiffness, damping, or deformation amplitude using the live sliders.
3. Record the new numeric values below and update `data/motionConfig.ts`.

## Tuning Log

| Date | Parameter Changed | Old Value | New Value | Reason / Feel Goal |
|---|---|---|---|---|
| Initial | Camera Stiffness | 70 | 70 | Physical underdamped spring with ~4% overshoot |
| Initial | Camera Damping | 12 | 12 | Settles in < 900 ms after scroll stops |
| Initial | Signal Thread Width | 0.045 | 0.045 | Base organic tubular radius |
| Initial | Hero Power-on Duration | 1.2s | 1.2s | Complete before overlay text reveal |
