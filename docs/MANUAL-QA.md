# Lumavane Manual QA Matrix (§18, §19 Row 13)

This scorecard covers manual device feel, motion responsiveness, screen-reader accessibility, and PWA installation passes. Scores are rated 1 to 5 (threshold: all scores >= 4 before launch).

## Device & Platform Feel Scorecard

| Device / Platform | Scroll Weight & Inertia | Camera Settle (<900ms) | No Judder / Stutter | Text Legibility | Signal Thread Visibility | Quick Picker Jumps | Overall Score (1-5) | Verified By & Date |
|---|---|---|---|---|---|---|---|---|
| Low-end Android (<= 4GB, Chrome) | | | | | | | NOT VERIFIED | |
| Mid-range Android (Chrome) | | | | | | | NOT VERIFIED | |
| iPhone (Safari, iOS 17+) | | | | | | | NOT VERIFIED | |
| iPad (Safari) | | | | | | | NOT VERIFIED | |
| Laptop Integrated GPU (Chrome) | | | | | | | NOT VERIFIED | |
| Desktop Firefox (Mac/Win) | | | | | | | NOT VERIFIED | |
| Desktop Safari (macOS) | | | | | | | NOT VERIFIED | |
| High-Refresh / 4K Monitor | | | | | | | NOT VERIFIED | |

## Input Methods Pass

| Input Method | Smoothness | Navigation Precision | Score (1-5) | Status |
|---|---|---|---|---|
| Mouse Wheel (Discrete steps) | | | NOT VERIFIED | |
| Precision Trackpad (Continuous) | | | NOT VERIFIED | |
| Keyboard (PageDown, Space, End) | | | NOT VERIFIED | |

## Accessibility & Security Pass

| Test | Tool / Setup | Expected Outcome | Result |
|---|---|---|---|
| Ad Blocker Resilience | uBlock Origin (Strict) | All forms, buttons, and navigation function without console errors | NOT VERIFIED |
| Screen Reader Pass | NVDA (Windows) / VoiceOver (Mac/iOS) | Full semantic announcement of headings, chapter rail, carousel slides, and forms | NOT VERIFIED |
| Standalone PWA Installation | Android Chrome & iOS Safari | Launches standalone with top/tab bars, offline support, safe-area insets | NOT VERIFIED |
| Real Email Inbox Placement | Gmail & Outlook | Delivered to primary inbox (not spam folder) | NOT VERIFIED |
