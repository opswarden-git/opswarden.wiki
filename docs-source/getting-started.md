# Getting Started

This guide walks you through setting up and running **OpsWarden** on your local machine using Docker Compose or native development tools.

---

## Prerequisites

Ensure you have the following tools installed:

| Tool | Version / Requirement | Purpose |
| :--- | :--- | :--- |
| **Docker & Docker Compose** | 20.10+ / Compose v2 | Complete stack execution (Database, Backend, Web, Desktop packager) |
| **Rust** | 1.80+ | Native backend development ([server/](https://github.com/opswarden-git/opswarden/tree/main/server)) |
| **Node.js & npm** | Node v20+ / npm v10+ | Web client & tooling ([client-web/](https://github.com/opswarden-git/opswarden/tree/main/client-web)) |
| **Tauri Prerequisites** | System C compiler & webkit2gtk | Desktop application development ([client-desktop/](https://github.com/opswarden-git/opswarden/tree/main/client-desktop)) |

---

## Quick Start (Docker Compose)

Clone the repository and launch the full operational stack:

```bash
git clone https://github.com/opswarden-git/opswarden.git
cd opswarden
cp .env.example .env
docker compose up --build
```

Compose provisions and links four core services:

| Service | Endpoint | Description |
| :--- | :--- | :--- |
| **Web Client** | `http://localhost:8081` | Next.js web application (`/en` and `/fr`) |
| **Backend API** | `http://localhost:8080` | Rust Axum REST and WebSocket server |
| **PostgreSQL** | `localhost:5433` | Relational database engine |
| **Desktop Artifacts** | `./artifacts/` | Compiled Linux AppImage and DEB packages |

---

## Verifying Local Health

After starting the stack, verify that each layer is responsive:

```bash
# Check Rust API health
curl http://localhost:8080/health

# Check localized automation catalog & server metadata
curl http://localhost:8080/about.json

# Check Web Application accessibility
curl http://localhost:8081/en
```

---

## Local Component Development

### 1. Backend Server ([server/](https://github.com/opswarden-git/opswarden/tree/main/server))

```bash
cd server
cargo run                                   # Start API server on http://localhost:8080
cargo test                                  # Execute Rust unit and integration tests
cargo clippy --all-targets -- -D warnings   # Run linter
cargo fmt --check                           # Verify code formatting
```

### 2. Web Application ([client-web/](https://github.com/opswarden-git/opswarden/tree/main/client-web))

```bash
# Run commands from the repository root
npm ci
npm run dev --workspace client-web           # Start dev server on http://localhost:4242
npm run build --workspace client-web         # Build production web bundle
npm run typecheck --workspace client-web     # TypeScript verification
npm run test --workspace client-web          # Vitest test suite
```

### 3. Desktop Application ([client-desktop/](https://github.com/opswarden-git/opswarden/tree/main/client-desktop))

```bash
just desktop-dev                             # Start Tauri application in URL dev mode
```

---

## Quality & Test Gates

The project enforces strict code coverage and quality thresholds before any pull request is merged:

- **Rust Backend**: Monitored via Tarpaulin (`just coverage`). Source-line coverage must exceed **70%**.
- **Web Frontend**: Enforced via ESLint 9 Core Web Vitals and Vitest (`npm run test:coverage`). Statement/Function coverage must exceed **65%** and Branch coverage **55%**.

For detailed contribution workflows and Definition of Done, consult [HOWTOCONTRIBUTE.md](https://github.com/opswarden-git/opswarden/tree/main/HOWTOCONTRIBUTE.md) or the [Contributing Guide](contributing/index.md).
