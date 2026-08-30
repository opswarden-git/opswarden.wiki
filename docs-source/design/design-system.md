# Design System Reference

This document mirrors the canonical technical tokens and primitives defined in [DESIGN_SYSTEM.md](https://github.com/opswarden-git/opswarden/tree/main/DESIGN_SYSTEM.md). All variables are declared on `:root` in [globals.css](https://github.com/opswarden-git/opswarden/tree/main/client-web/app/globals.css).

---

## Primary Brand Palette (5 Colors)

| Token Name | Hex Code | Semantic Role |
| :--- | :--- | :--- |
| `--bg` | `#15161A` | Control-room background canvas |
| `--panel` | `#1C1D22` | Cards, input fields, and secondary surfaces |
| `--text` | `#E7E7EA` | Primary body text and high-priority content |
| `--gold` | `#FBC02D` | OpsWarden primary brand accent, focus rings, and constructive actions |
| `--danger` | `#C62828` | Destructive actions, danger feedback, and critical alerts |

---

## Semantic Action Roles

| Role | Token Alias | Purpose |
| :--- | :--- | :--- |
| **Primary Action** | `--action-primary` | Main constructive action on a page or dialog |
| **Secondary Action** | `--action-secondary` | Cancel, close, back, or alternative choices |
| **Destructive Action** | `--action-danger` | Irreversible deletion, member ban, or release cancellation |
| **Success Feedback** | `--feedback-success` | Successful operation toast or badge |
| **Warning Feedback** | `--feedback-warning` | Requires attention without blocking execution |
| **Danger Feedback** | `--feedback-danger` | Critical system error or blocked release state |

---

## Radius System

Radius identifies component semantics. Tokens follow standard Primer scales:

| Token | Value | Applied To | Forbidden For |
| :--- | :--- | :--- | :--- |
| `--ow-radius-sm` | `3px` | Badges, operational tags, inline status | Buttons, modal cards |
| `--ow-radius-md` | `6px` | Buttons, text inputs, standard containers | - |
| `--ow-radius-lg` | `12px` | Dialog windows, slide-over sheets | Row-level items |
| `--ow-radius-full` | `9999px` | Avatars, presence dots, status pills | Rectangular boxes |

---

## Verification & Tests

Design tokens and primitive contracts are automatically validated by:
- [design-tokens.test.ts](https://github.com/opswarden-git/opswarden/tree/main/client-web/app/design-tokens.test.ts)
- [state-encoding.test.ts](https://github.com/opswarden-git/opswarden/tree/main/client-web/components/state-encoding.test.ts)
