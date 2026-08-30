# UI Guidelines

This document mirrors the UI guidelines defined in [UI_GUIDELINES.md](https://github.com/opswarden-git/opswarden/tree/main/UI_GUIDELINES.md).

---

## Operational Interface Principles

OpsWarden provides a dark, calm, and high-density operational environment. Responders must identify resource state, affected services, and safe next actions without relying on color alone.

---

## Accessibility Contract (WCAG 2.2 AA)

- **Contrast Ratios**: Body text meets at least 4.5:1 contrast against dark surfaces.
- **Triple State Encoding**: Every status badge conveys meaning via **Color + Icon + Text**.
- **Keyboard Navigation**: Dialogs, menus, and forms support full keyboard focus traversal and Escape dismissal.
- **Motion Reduction**: `prefers-reduced-motion: reduce` reduces transition durations to `0.01ms` without losing operational feedback.

---

## Component Taxonomy

| Component | Shared Primitive | Contract |
| :--- | :--- | :--- |
| **Buttons** | [Button.tsx](https://github.com/opswarden-git/opswarden/tree/main/client-web/components/ui/Button.tsx) | Primary, Secondary, Ghost, Danger variants |
| **Alerts** | [Alert.tsx](https://github.com/opswarden-git/opswarden/tree/main/client-web/components/ui/Alert.tsx) | Info, Success, Warning, Danger tones |
| **Status Badge** | [StatusBadge.tsx](https://github.com/opswarden-git/opswarden/tree/main/client-web/components/ui/StatusBadge.tsx) | Opaque panel with icon + text label |
| **Dialog Shell** | [Dialog.tsx](https://github.com/opswarden-git/opswarden/tree/main/client-web/components/ui/Dialog.tsx) | Radix accessibility overlay with desktop modal & mobile sheet support |
| **Confirmation** | [ConfirmDialog.tsx](https://github.com/opswarden-git/opswarden/tree/main/client-web/components/ui/ConfirmDialog.tsx) | Names target resource & explicit consequence |
