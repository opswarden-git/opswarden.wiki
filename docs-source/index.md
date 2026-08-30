# OpsWarden Documentation

Welcome to the **OpsWarden** documentation. OpsWarden is an open-source, real-time incident response and safe release coordination platform designed for Cloud-Native technical teams.

---

## Core Capabilities

```mermaid
graph LR
    Incidents[Incident Response<br/>War Room & Presence] --> Platform[OpsWarden Engine<br/>Rust & PostgreSQL]
    Releases[Release Coordination<br/>Step Validation & Incident Locks] --> Platform
    Automations[Action→REAction<br/>Webhooks & Rule Engine] --> Platform
    Platform --> WebApp[Next.js Web Client]
    Platform --> DesktopApp[Tauri Desktop Client]
```

- **Real-Time Incident Response**: Triage and resolve incidents in shared operational War Rooms with live responder presence, timeline history, and atomic updates.
- **Safe Release Coordination**: Validate release deployments step-by-step with automatic safety blocks whenever active incidents put deployments at risk.
- **Action→REAction Engine**: Automate operational workflows via durable rule evaluation triggered by GitHub, GitLab, Alertmanager, or custom Webhooks.
- **Unified Multi-Client Access**: Experience high-performance interactions across web and desktop platforms powered by a single Rust backend.

---

## Explore by Section

<div class="grid cards" markdown>

-   **[Getting Started](getting-started.md)**

    Set up your environment, launch the stack with Docker Compose, and run your first incident workflow.

-   **[Architecture](architecture/index.md)**

    Learn about the hexagonal monolith design, domain boundaries, state persistence, and WebSocket event propagation.

-   **[Design System & UI Guidelines](design/index.md)**

    Explore visual guidelines, color scales, semantic tokens, WCAG 2.2 AA accessibility contracts, and shared component primitives.

-   **[API & Protocol Reference](reference/index.md)**

    Inspect complete REST API endpoints, real-time WebSocket event specifications, and the relational database schema.

-   **[Contributing](contributing/index.md)**

    Review code standards, testing requirements, workflow conventions, and the Definition of Done.

</div>

---

## Canonical Contracts & Source References

The platform enforces strict technical invariants documented in the source repository:

- [Design System](design/design-system.md) — Technical tokens, color palettes, border weights, and radius rules.
- [UI Guidelines](design/ui-guidelines.md) — Interface hierarchy, WCAG 2.2 Level AA accessibility, and responsive state grammar.
- [WebSocket Protocol](reference/websocket.md) — Real-time frame formats, delivery scopes, and reconnection logic.
- [Contributing Guide](contributing/index.md) — Contribution guidelines, architecture layers, and test suites.
