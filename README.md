# Smart Consumption Control (SCC) — Panel Review

Smart Consumption Control (SCC) is a specialized procurement review cockpit developed for Bosch purchasing and sourcing controllers. It provides end-to-end visibility into sourcing requests transferred from upstream SRM platforms (such as Wescale/GP), augments requests with AI-driven risk and compliance analytics, and enables controllers to take informed procurement decisions.

---

## Table of Contents

- [Overview & Purpose](#overview--purpose)
- [Key Features](#key-features)
  - [Sourcing Requests List Cockpit](#1-sourcing-requests-list-cockpit)
  - [Sourcing Request Detail Review](#2-sourcing-request-detail-review)
  - [AI Analytics & Decision Cockpit](#3-ai-analytics--decision-cockpit)
- [Architecture & Tech Stack](#architecture--tech-stack)
- [Data Flow & Integration](#data-flow--integration)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Configuration](#environment-configuration)
  - [Running the App](#running-the-app)
- [Build & Deployment](#build--deployment)
- [License](#license)

---

## Overview & Purpose

In large-scale enterprise procurement, sourcing requests often involve complex compliance, split-order patterns, benchmark pricing deviations, and sole-source dependencies.

The **Smart Consumption Control** cockpit bridges raw sourcing request payloads with AI verification modules to:
1. Detect split purchase orders and policy bypasses.
2. Cross-reference proposed pricing against framework agreements and market benchmarks.
3. Identify single-source risks and evaluate alternative suppliers.
4. Facilitate technical clarifications directly with requisition creators.
5. Provide a standardized decision loop (Approve, Reject, or Return for Revision).

---

## Key Features

### 1. Sourcing Requests List Cockpit
- **Live Data Ingestion**: Fetches active sourcing requests directly from the Bosch P2O Twin Data API.
- **Dynamic Detail Enrichment**: Concurrently enriches list items with display numbers, titles, suppliers, estimated amounts, and buying channels.
- **Columns**:
  - `Request Number`: Leading display number or identifier linking to the detail view.
  - `Title`: Sourcing request subject.
  - `Supplier`: Proposed supplier name.
  - `Amount`: Total estimated spend with currency.
  - `Buying Channel`: Originating purchasing channel (e.g., `TENDER_JAGGAER`, `TENDER`).
  - `Status`: Current workflow status badge (e.g., `TRANSFERRED_TO_BUYER`) with check indicators.
- **Dual Filter & Search**:
  - Global search across Request Number, Title, and Buying Channel.
  - Dedicated **Supplier Filter** with dynamic auto-completion datalist and quick-clear action.
- **Pagination & Caching**: Multi-page navigation with background pre-fetching and client-side session caching.
- **CSV Export**: One-click CSV export of all filtered and sorted records.

### 2. Sourcing Request Detail Review
- **Request Info Panel**:
  - **General Details**: Business unit, Department, Material group, Proposed supplier, Number of items, Technical contact.
  - **Sourcing Preferences**: Preference of request, Procurement type, Order type, Recurring demand, Quotation deadline.
  - **Quality & Contract Info**: Delivery date, Existing contract references, NDA necessity, Q-relevance, Quality risk level, and Outsourcing flags.
  - **Internal Note**: Parsed from header-level `notes` containing `type: "INTERNAL"`, with automatic fallback to processing time buyer feedback.
  - **Organizational Data**: Country, Company Code, Plant, and Purchasing Organization.
  - **Persistent Attachments Section**: Always displayed with item count and file references, with a clean placeholder when empty.

### 3. AI Analytics & Decision Cockpit
- **AI Analysis Tab**: Breakdown of checks, risk alerts (e.g., split check findings), and natural language executive summaries.
- **AI Scorecard Tab**: Multi-dimensional grading across pricing, contract coverage, supplier risk, and demand patterns.
- **Supplier Analytics**: Sole-source viability evaluation, framework agreement utilization, and competitor benchmarking.
- **Interactive Technical Clarifications**: Questionnaire modal to formulate technical inquiries and send clarification requests to buyers.
- **Decision Panel**: Actionable Approve, Reject, or Return workflows with modal justification logging.

---

## Architecture & Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [React 19](https://react.dev/) + [React Router DOM v6](https://reactrouter.com/) |
| **Build Tool** | [Vite 5](https://vitejs.dev/) |
| **UI Design System** | [Bosch ADUX Component Library](https://pkgs.dev.azure.com/BdCsAi/CsAi/_packaging/aduxcomponents/npm/registry/) (`@bosch-adux/adux-library-npm`) |
| **Styling** | Bosch ADUX theme tokens & custom responsive CSS (`src/styles.css`) |
| **API Proxy** | Vite reverse proxy (`http-proxy`) with HTTPS keep-alive agents |
| **Data Format** | JSON (REST API) + S3 object storage payloads (`object.json`, `split_check.json`, `summary.json`) |

---

## Data Flow & Integration

```
[ Wescale / GP Sourcing Engine ]
               │
               ▼
[ Bosch P2O Twin Data API Gateway ]
               │  (X-API-Key Authenticated)
               ▼
[ Vite Dev Server / Reverse Proxy (/api/v1) ]
               │
      ┌────────┴────────┐
      ▼                 ▼
[ sourcingService ] [ requestService ]
      │                 │
      ▼                 ▼
[ React Hooks: useRequestData, useSourcingSummary, etc. ]
               │
               ▼
[ UI Components: SourcingRequestsList, RequestPanel, AiPanel ]
```

- When `USE_MOCK = false`, live data is queried from the Sourcing API host configured in `.env`.
- If an endpoint is unreachable or in standalone mode, services gracefully fall back to local mock data (`src/api/mock/allData.js`).

---

## Project Structure

```
KD_TEST_REP1/
├── index.html                 # Main application HTML entry point
├── package.json               # Package configuration and dependencies
├── vite.config.js             # Vite configuration with proxy and build plugins
├── .env                       # API host, endpoints, and credentials
├── .npmrc                     # Bosch ADUX Azure artifact registry configuration
├── src/
│   ├── main.jsx               # React DOM root render
│   ├── App.jsx                # Application root, routing, and state orchestration
│   ├── styles.css             # Application-wide styling and layout classes
│   ├── api/
│   │   ├── config.js          # API base URLs, mock toggle, standalone flags
│   │   ├── services/
│   │   │   ├── sourcingService.js    # Sourcing requests list, detail, and caching
│   │   │   ├── requestService.js     # Detail transformation, notes mapping, questionnaires
│   │   │   ├── decisionService.js    # Decision submission service
│   │   │   ├── notificationService.js# Notifications handler
│   │   │   └── srIdService.js        # Sourcing request ID validation
│   │   └── mock/
│   │       ├── allData.js     # Comprehensive mock dataset for offline development
│   │       └── srIds.json     # Mock request ID collection
│   ├── components/
│   │   ├── SourcingRequestsList.jsx # Main list cockpit with search & supplier filter
│   │   ├── RequestPanel.jsx         # Sourcing request detail & attachments panel
│   │   ├── RequestHeader.jsx        # Breadcrumbs, display numbers, quick actions
│   │   ├── AppHeader.jsx            # Bosch logo, title, notification center
│   │   ├── AiPanel.jsx              # Tabbed container for AI features
│   │   ├── AiAnalysisTab.jsx        # Analysis checks and findings
│   │   ├── AiScorecardTab.jsx       # Scorecard dimensions
│   │   ├── SupplierAnalytics.jsx    # Supplier viability and contracts
│   │   ├── DecisionPanel.jsx        # Decision submission interface
│   │   ├── DecisionDialog.jsx       # Confirmation modal for approval/rejection
│   │   ├── QuestionnaireForm.jsx    # Clarification inquiry builder
│   │   ├── ConversationLogTab.jsx   # Audit timeline of events
│   │   ├── ChecksPanel.jsx          # Policy and split check findings
│   │   └── BoschStripe.jsx          # Corporate brand visual stripe
│   └── hooks/
│       ├── useRequestData.js        # Loads transformed request detail
│       ├── useSourcingSummary.js    # Loads AI summary and attachment metadata
│       ├── useSupplierAnalytics.js  # Loads supplier analytics data
│       ├── useScorecard.js          # Loads dimensional scorecard data
│       ├── useChecks.js             # Loads check findings
│       ├── useAiAnalysis.js         # Loads AI analysis modules
│       ├── useTimeline.js           # Loads request audit timeline
│       ├── useSuggestedQuestions.js # Loads technical clarification prompts
│       ├── useNotifications.js      # Manages user notifications
│       └── useSriId.js              # Resolves route params and ID validation
└── dist/                      # Production build output
```

---

## Getting Started

### Prerequisites
- **Node.js**: Version 18.x or later.
- **npm**: Version 9.x or later.
- **Bosch Network / VPN Access**: Required for querying live Bosch Cloud endpoints and accessing the private ADUX npm registry.

### Installation
Ensure `.npmrc` is present in the project root with the appropriate Azure DevOps auth token for `@bosch-adux`, then run:

```bash
npm install
```

### Environment Configuration
Configure your `.env` file in the project root:

```env
# API Host for Sourcing request List & Details
SOURCING_API_HOST=https://your-sourcing-api-host.example.com

# API URIs
SOURCING_API_ALL_LISTS_URI=/api/v1/data/sourcing-requests?limit=10&offset=0
SOURCING_API_DETAILS_URI=/api/v1/data/sourcing-requests/{id}

# API Key Header
SOURCING_API_KEY_NAME=X-API-Key
SOURCING_API_KEY_VALUE=your-api-key-here
```

### Running the App

Start the Vite development server:
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Build & Deployment

### Standard Production Build
Compile optimized production assets into the `dist/` directory:
```bash
npm run build
```

Preview the production build locally:
```bash
npm run preview
```

### Standalone Single-File Distribution
For environments requiring zero prerequisites or file-based opening (`file://` protocol):
```bash
npm run build:standalone
```
This generates a self-contained bundle in `dist-standalone/`.

---

## Deployment to Red Hat OpenShift

This repository includes production-ready manifests and a multi-stage Docker build configured for **Red Hat OpenShift** using **Red Hat UBI 9 Nginx** running as non-root on port `8080`.

### Architecture & Isolation Guarantee
This application is strictly scoped to avoid any interference with existing workloads in your OpenShift space:
- **Unique App Prefix (`p2o-scc-ui-*`)**: All resources (Deployment, Service, Route, Secrets, BuildConfig, ImageStream) and labels are isolated under `p2o-scc-ui` to guarantee zero collisions or traffic hijacking.
- **OpenShift BuildConfig**: Clones this GitHub repository and mounts an internal `p2o-scc-ui-npm-secret` containing your private package registry token.
- **Multi-Stage Build**:
   - Builder stage: Installs dependencies using `.npmrc` and compiles static assets (`npm run build`).
   - Runtime stage: Packages static assets into `registry.access.redhat.com/ubi9/nginx-124`. The private `.npmrc` token is discarded and never included in the final image.
- **Non-Root & Lightweight**: Runs non-root (UID `1001` / GID `0`) per OpenShift `restricted-v2` SCC with conservative resource requests (100m CPU / 128Mi RAM), preventing resource starvation for neighboring applications.
- **SPA Routing & Reverse Proxy**: Nginx handles client-side React Router navigation (`try_files $uri $uri/ /index.html;`) and reverse proxies `/api/v1/` to the backend Sourcing API with `X-API-Key` injected from OpenShift Secrets.
- **External Access**: Exposes an HTTPS Route with edge TLS termination.

### Step-by-Step Deployment Runbook

#### 1. Push Code to GitHub
Ensure all local secrets remain untracked (guaranteed by `.gitignore`):
```bash
git add .
git commit -m "feat: prepare application for GitHub and Red Hat OpenShift deployment"
git push -u origin main
```

#### 2. Log in to your OpenShift Cluster
```bash
oc login --server=<OPENSHIFT_API_URL> --token=<YOUR_TOKEN>
oc project <YOUR_PROJECT_NAMESPACE>
```

#### 3. Pre-Flight Safety Verification
Verify that no conflicting resources exist in the namespace:
```bash
oc get deployment,svc,route,secret,buildconfig,imagestream -l app=p2o-scc-ui
```
*(If this returns "No resources found", you are 100% clear with zero risk of collision.)*

#### 4. Create Isolated OpenShift Secrets
Create the build secret from your local `.npmrc` (so the builder can download `@bosch-adux`):
```bash
oc create secret generic p2o-scc-ui-npm-secret --from-file=.npmrc=.npmrc
```

Create the application backend credentials secret:
```bash
oc create secret generic p2o-scc-ui-api-secret \
  --from-literal=SOURCING_API_HOST="https://p2o-dt-data-api-ci-ibuy-accounting.apps.de3pro.osh.ipz001.internal.bosch.cloud" \
  --from-literal=SOURCING_API_KEY_VALUE="your-api-key-here"
```

*(Optional)* Create a secret for GitHub Webhooks:
```bash
oc create secret generic p2o-scc-ui-webhook-secret \
  --from-literal=WebHookSecretKey="$(openssl rand -hex 20)"
```

#### 5. Dry-Run & Apply Manifests
Test the manifests first with client-side dry-run (does not modify cluster state):
```bash
oc apply -k openshift/ --dry-run=client
```

Apply all resources using Kustomize:
```bash
oc apply -k openshift/
```

#### 6. Trigger Build and Monitor
Start the container build in OpenShift and follow logs:
```bash
oc start-build p2o-scc-ui-build --follow
```

#### 7. Check Deployment & Retrieve Live URL
```bash
# Verify rolling update status
oc rollout status deployment/p2o-scc-ui

# Retrieve external HTTPS URL
oc get route p2o-scc-ui -o jsonpath='{"https://"}{.spec.host}{"\n"}'
```

---

## License

Internal Robert Bosch GmbH project. Confidential — for internal use only.
