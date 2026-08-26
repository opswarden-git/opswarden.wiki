# Overview

OpsWarden coordinates incidents, releases and automated responses in one shared
operational workspace. This wiki carries three kinds of page: written guides,
the four contracts the repository owns, and boards generated from the source
tree every time the portal is built. A generated board can never drift from the
code, because it is read from it.

Everything below is one click away. The sidebar holds the same map, and search
covers guides and generated boards alike.

## [Get started](getting-started.md)

Run the pinned stack with Docker, verify the delivery end to end, then work on
the server, the web client or the desktop shell on its own.

## [Product](inventory/index.md)

- [Roles and permissions](inventory/capabilities.md) — which of the three roles
  may do what, cell by cell.
- [Conversations](inventory/conversations.md) — what the war room and direct
  messages each support.
- [Automations](inventory/automations.md) — the services that can trigger a
  rule, and what a rule can run back.

## [Architecture](architecture/index.md)

- [Data model](reference/data-model.md) — the tables, their relations and the
  invariants a migration must not break.
- [Data and lifecycles](inventory/data.md) — the migration ledger and the state
  machines it enforces.
- [Events and realtime](inventory/events.md) — which event reaches whom, and on
  which WebSocket frame.

## [API reference](reference/index.md)

- [REST API](reference/rest-api.md) — endpoints, access levels and the stable
  error contract.
- [WebSocket protocol](reference/websocket.md) — envelopes, scopes,
  authorization and reconnection.
- [HTTP routes](inventory/api.md) — every route the router actually exposes.
- [Error catalogue](inventory/errors.md) — every error variant, its code and the
  HTTP status it produces.

## [Interface](design/index.md)

- [UI guidelines](design/ui-guidelines.md) — layout, interaction, accessibility
  and the review checklist.
- [Design system](design/design-system.md) — colour, type, spacing and the brand
  assets.
- [Primitives and tokens](inventory/ui.md) — the shared components and the
  tokens declared on `:root`.
- [Copy budget](inventory/i18n.md) — how much prose each screen may carry, per
  locale.
- [DOM contracts](inventory/contracts.md) — the attributes the end-to-end suite
  selects.

## [Contributing](contributing/index.md)

Repository layout, the checks each area must pass before a pull request, branch
naming and the definition of done.
