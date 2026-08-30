# System Architecture

**OpsWarden** is designed as a modular **Hexagonal Monolith**. All core domain logic, state authorization, and invariant enforcement reside within a single high-performance Rust process. Both Next.js web and Tauri desktop interfaces consume the same unified REST and WebSocket API contracts.

---

## Architectural Layers

```mermaid
flowchart LR
    Handlers[handlers<br/>Axum REST & WebSocket] --> App[app<br/>Use Cases & Orchestration]
    App --> Ports[ports<br/>Traits & Interfaces]
    Ports --> Domain[domain<br/>Pure Business Invariants]
    Adapters[adapters<br/>PostgreSQL · Vault · Event Bus] -. Implement .-> Ports
```

The system enforces strict inward dependency flow. Domain models contain zero external framework dependencies:

| Layer | Path | Responsibilities | Invariants |
| :--- | :--- | :--- | :--- |
| **Domain** | [server/src/domain/](https://github.com/opswarden-git/opswarden/tree/main/server/src/domain) | Pure models, lifecycle state machines, domain events, stable error codes | No HTTP, SQL, or transport dependencies |
| **Ports** | [server/src/ports/](https://github.com/opswarden-git/opswarden/tree/main/server/src/ports) | Trait definitions required by application use cases | Pure Rust interfaces |
| **App** | [server/src/app/](https://github.com/opswarden-git/opswarden/tree/main/server/src/app) | Authorization-aware use case orchestration | Executes database transactions and emits events |
| **Adapters** | [server/src/adapters/](https://github.com/opswarden-git/opswarden/tree/main/server/src/adapters) | PostgreSQL SQLx queries, Tokio event bus, AES-GCM credential vault | Implements port traits; no business policy |
| **Handlers** | [server/src/handlers/](https://github.com/opswarden-git/opswarden/tree/main/server/src/handlers) | Axum REST routes, JSON serialization, WebSocket frame dispatch | Thin transport mapping |
| **Client** | [client-web/](https://github.com/opswarden-git/opswarden/tree/main/client-web) | UI components, local query caching, responsive rendering | Never dictates server-side business rules |

---

## End-to-End Execution Flow

When a user triggers an operational action (e.g., acknowledging an incident or validating a release step), data flows through six distinct phases:

1. **HTTP Action**: The client sends a signed bearer JWT request to an Axum endpoint.
2. **Handler Validation**: Handlers parse parameters and extract caller identity from JWT headers.
3. **Use Case Execution**: The application layer checks caller team capability (Observer, Responder, Manager).
4. **Database Transaction**: SQLx executes the state mutation within an atomic PostgreSQL transaction.
5. **Event Emission**: Upon commit, the use case publishes a `DomainEvent` to the in-memory Tokio broadcast channel.
6. **WebSocket Relay**: The WebSocket edge filters and broadcasts JSON frames to all authorized team members in real-time.

```mermaid
sequenceDiagram
    autonumber
    actor User as Responder
    participant Web as Web Client
    participant API as Axum Handler
    participant App as Use Case
    participant DB as PostgreSQL
    participant WS as WebSocket Bus
    actor Peer as Teammates

    User->>Web: Click "Acknowledge Incident"
    Web->>API: PUT /api/incidents/{id}/status (Bearer JWT)
    API->>App: Execute AcknowledgeIncident(user_id, incident_id)
    App->>DB: UPDATE incidents SET status = 'ack' WHERE id = ...
    DB-->>App: OK (Transaction Committed)
    App->>WS: Publish(IncidentStateChanged)
    WS-->>Peer: Broadcast WebSocket Frame
    App-->>API: IncidentDTO
    API-->>Web: 200 OK (JSON)
```

---

## Code Base Organization

```text
opswarden/
├── server/                     # Rust backend process
│   ├── src/
│   │   ├── domain/             # Pure models & state rules
│   │   ├── ports/              # Trait definitions
│   │   ├── app/                # Application use cases
│   │   ├── adapters/           # Database & external providers
│   │   └── handlers/           # Axum HTTP & WebSocket routes
│   └── migrations/             # Versioned PostgreSQL migrations
├── client-web/                 # Next.js web application
├── client-desktop/             # Tauri desktop wrapper
├── contracts/                  # Shared role capabilities JSON
└── docs/                       # Architectural Decision Records (ADRs)
```

For complete relational data model details, inspect [data-model.md](../reference/data-model.md) and [WEBSOCKET_SPEC.md](https://github.com/opswarden-git/opswarden/tree/main/WEBSOCKET_SPEC.md).
