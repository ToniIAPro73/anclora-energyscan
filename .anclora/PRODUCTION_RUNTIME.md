# Canonical user review and release protocol — workspace policy v2.2

Finished and validated work has standing authorization (D-2026-0066): commit, push `development`, wait for CI, promote through `.github/workflows/promote.yml` (`development` -> `staging` -> `production` -> `main`, fast-forward only), verify the effective deployment and `aos sync`. The owner's express restrictions and this repository's own steps in this manifest prevail.

# Anclora Energyscan — Production Runtime Manifest

PRODUCTION_RUNTIME_MANIFEST_VERSION=2.0
PROMOTION_REPORT=SINGLE_SUMMARY_AT_END
PROMOTION_PARALLEL_ACROSS_REPOS=true
PROMOTION_MULTI_REPO_SCOPE_ALLOWED=true
PROMOTION_DISPATCH_FULL_CHAIN_ONCE=true
PROMOTION_STOP_ON_GATE_FAILURE=true
PROMOTION_REQUIRES_PRE_STEP_GATES=true
PROMOTION_MECHANISM=.github/workflows/promote.yml
PROMOTION_AUTHORIZATION=STANDING
PROMOTION_FLOW=development->staging->production->main
PROMOTION_SUPPORTED=true
SECRET_COMMIT_FORBIDDEN=true
SECRET_OUTPUT_FORBIDDEN=true
PROMOTION_FORCE_PUSH_ALLOWED=false
TEST_EXECUTION_POLICY=BATCHED
STOP_WHEN_SUFFICIENT_EVIDENCE=true
CAVEMAN_GRANULARITY=TASK
CAVEMAN_MODE_DEFAULT=AUTO
TOKEN_ECONOMY_POLICY=ADAPTIVE
QA_MODE_DEFAULT=AUTO
DEVELOPMENT_VALIDATION_REQUIRED=true
PUSH_TARGET=origin/development
FEATURE_BRANCHES=DISALLOWED
DEFAULT_BRANCH=development
WORKING_BRANCH=development
ANCLORA_FLOW_CONTRACT_VERSION=2.0
ANCLORA_FLOW_VERSION=1
PROMOTION_REQUIRED_CHECKS=validate
PROMOTION_AUTHORIZED_CHECK_APPS=github-actions
RUNTIME_CONTRACT_AUTHORITY=CANONICAL
STATUS=PRODUCTION_RUNTIME_CONFIRMED
LOCAL_RUNTIME_MODEL=PRODUCTION_BACKED
DO_NOT_CREATE_DEVELOPMENT_DATABASE=true

Runtime, environment, database, migration, QA and Git rules declared in this
manifest override generic agent defaults or home-directory agent policies.

<!-- ANCLORA-AOS-RUNTIME:START -->
## 0. Runtime Semantics (generated from declared facts; UNKNOWN = not verifiable)

```text
SOURCE_BRANCH=development
EXECUTION_LOCATION=LOCAL
DEPLOYMENT_PROVIDER=Vercel
PREVIEW_REQUIRED=false
DOCKER_ROLE=NOT_USED
```
<!-- ANCLORA-AOS-RUNTIME:END -->

## 1. Application Identity

APPLICATION_NAME=Anclora Energyscan
REPOSITORY=anclora-energyscan
APPLICATION_TYPE=fullstack
FRAMEWORK=Next.js

## 2. Runtime Topology

FRONTEND_PROVIDER=Vercel
BACKEND_PROVIDER=Vercel Serverless Functions
PRODUCTION_DOMAIN=anclora-energyscan-48izqyqp0-pmi140979-6354s-projects.vercel.app
PRODUCTION_DEPLOYMENT_PROVIDER=Vercel

```text
Browser / Client
   ↓
Vercel Frontend (Next.js)
   ↓
Backend Services
   ├── Database: Neon/Postgres
   └── External Integrations
```

## 3. Production Database Contract

DATABASE_PROVIDER=Neon/Postgres
DATABASE_SCOPE=production
LOCAL_DATABASE_SCOPE=production

Local development intentionally connects to the Production database.
This is the Anclora operating model.
Do not create or switch to a Development, Preview, Staging, ephemeral,
local or alternate database unless Toni explicitly requests it.

## 4. Database Migration Contract

MIGRATION_SYSTEM=Prisma ORM
MIGRATION_STRATEGY=PRISMA_MIGRATE
MIGRATION_DIRECTORY=./prisma/migrations
MIGRATION_GATE_ADOPTED=false
MIGRATION_RUNNER=npx prisma migrate deploy

All schema migrations apply strictly against the designated production database.
Destructive drops or resets are strictly prohibited without authorization.

## 5. Storage Contract

STORAGE_PROVIDER=Vercel Blob
STORAGE_SCOPE=production

Local development utilizes production storage buckets/services according to the production-backed model.

## 6. Authentication Contract

AUTH_PROVIDER=NextAuth/Auth.js
AUTH_SCOPE=production
AUTH_ACCESS_PATTERN=DIRECT_ACCESS (D-2026-0067; anclora-vault/00-governance/contracts/core/ANCLORA_IDENTITY_INTEGRATION_PATTERNS.md)
AUTH_METHODS=local credentials (direct signup), delivered+qa.energyscan.admin@resend.dev and delivered+qa.energyscan.verify@resend.dev (verification/reset), Anclora Identity OIDC, Google/GitHub when configured
AUTH_IDENTITY_ENV=ANCLORA_IDENTITY_ENABLED, ANCLORA_IDENTITY_ISSUER_URL, ANCLORA_IDENTITY_CLIENT_ID, ANCLORA_IDENTITY_CLIENT_SECRET
AUTH_IDENTITY_LINKING=explicit from /settings only; never by e-mail match
AUTH_LOGIN_SURFACE=single branded "Continue with Anclora Identity" entry when Identity is enabled; local account recovery/linking routes remain available as defined above
AUTH_EMAIL_PROOF_REQUIRED=admin, provider claim and professional access require a verified address (emailed link, password reset, or Google/Identity email_verified for the same address)
AUTH_ADMIN_GRANT=ADMIN_USER_IDS (User.id) plus verified address; an e-mail address never grants administration
AUTH_PROVIDER_GRANT=ProviderAccount plus administrator-approved company status; existing companies are linked by an administrator only
AUTH_SESSION_REVOCATION=password reset invalidates every earlier session (credential stamp checked on each server read)
AUTH_ABUSE_LIMIT=5 per hour and client for sign-up, password reset, provider and professional requests (AnalyticsEventLog, hashed address); sign-up honeypot
AUTH_ACCOUNT_EMAIL=Resend (RESEND_API_KEY, EMAIL_FROM); verification and password reset, logged in EmailLog

## 7. External Services & Integrations

EXTERNAL_SERVICES=Vercel API, Production Database, Email/Notifications

## 8. Environment Files & Loading Order

ENV_FILES=.env.local (mode 0600), .env.production.local (fallback)
All local secret variables point to production services. Never commit .env files containing credentials.

## 9. Local vs Production Model

LOCAL_RUNTIME_MODEL=PRODUCTION_BACKED
DO_NOT_CREATE_DEVELOPMENT_DATABASE=true

Runtime, environment, database, migration, QA and Git rules declared in this
manifest override generic agent defaults or home-directory agent policies.

## QA Contract

QA_POLICY=WORKSPACE_PROPORTIONAL
FAST_TARGETED_TESTING_POLICY=MINIMUM_SUFFICIENT_SET
FAST_FULL_TEST_SUITE_ALLOWED=false
FULL_GATES_AFTER_EVERY_EDIT=false
REPEAT_UNCHANGED_SUCCESSFUL_GATES=false
VISUAL_QA_EXECUTION=BY_QA_MODE

QA_MINIMUM_FOR_DATABASE_MIGRATION=FULL
QA_MINIMUM_FOR_AUTH=FULL
QA_MINIMUM_FOR_RELEASE_PROMOTION=FULL

QA_AUTH_MODEL=DEDICATED_USER
QA_IS_DEDICATED=true
QA_IS_REAL_USER=false
REAL_USER_AS_QA_ALLOWED=false
QA_SCOPE=dedicated-user-owned-records
QA_REUSE=true
QA_CREATE_IF_MISSING=true
QA_DELETE_AFTER_TEST=false
QA_CREATION_CONFIRMATION_REQUIRED=false
QA_PERSISTENT_IDENTITY=qa.energyscan@anclora.local
QA_SECONDARY_IDENTITIES=qa.energyscan.signup@anclora.local and qa.energyscan.signup.prod@anclora.local (direct signup), qa.energyscan.sso@anclora.local (Identity only); passwords in .env.qa.local
QA_DATA_ISOLATION_MODEL=USER_OWNED_RECORDS
QA_WRITE_SCOPE=authenticated QA user records only; exclude unowned/demo records and never query or mutate another owner's records

For dedicated human QA: Use designated production test identity. Never use Toni's personal account or operational admins as QA accounts. Never delete test account after testing.

## 11. Git Branch & Operational Policy

## Anclora Single Flow v1 (flujo único)

Fuente canónica: `anclora-governance` (`AGENT_OPERATING_STANDARD` §10); `anclora-mods` conserva solo el tooling de hooks y el V1 histórico. Este bloque prevalece sobre cualquier valor anterior de las mismas claves en este fichero; si una clave aparece más de una vez, vale la última.

```text
ANCLORA_MODS_DIR=../anclora-mods

GIT_WORKFLOW_MODEL=FULL_PROMOTION
POST_PROMOTION_QA=REQUIRED

HOSTING_PROVIDER=vercel
DEPLOYMENT_ENGINE=vercel-git
PRODUCTION_DEPLOY_BRANCH=main
MAIN_DEPLOYS=true
ENV_URL_DEVELOPMENT=vercel-preview:development
ENV_URL_STAGING=vercel-preview:staging
ENV_URL_PRODUCTION=https://energyscan.anclora.com

PRODUCTION_BACKED_DEVELOPMENT=true
PRODUCTION_DATA_IS_FICTITIOUS=true
SINGLE_OPERATOR_PRODUCTION=true
SINGLE_OPERATOR_REVIEW_TRIGGER=SECOND_OPERATOR_OR_EXTERNAL_USERS
REAL_DATA_MUTATION_ALLOWED=false

QA_IDENTITY_REQUIRED_FOR_RUNTIME_TESTS=true
QA_CREDENTIALS_FILE=.env.qa.local
QA_CREDENTIALS_VARS=QA_EMAIL,QA_PASSWORD
QA_BOOTSTRAP_TOOL=scripts/qa/bootstrap-local-credentials.ts
QA_CREDENTIAL_PRINTING=FORBIDDEN
QA_CREDENTIAL_LOGGING=NEVER
QA_ADMIN_PRIVILEGES=false

VALIDATION_CHECKLIST_REQUIRED=true
VALIDATION_CHECKLIST_FILE=docs/VALIDATION_CHECKLIST.md
```

Las credenciales de QA siguen el estándar de `anclora-governance` (`AGENT_OPERATING_STANDARD` §10): cuenta persistente, credenciales en `.env.qa.local`, que se cargan sin imprimirlas.

QA_TEARDOWN_TOOL=scripts/qa/teardown-qa-data.ts

<!-- ANCLORA-AOS:START -->
ANCLORA_AOS_AUTHORITY=anclora-governance
Canonical rules: [AOS Adoption Standard](../../anclora-governance/standards/AOS_ADOPTION_STANDARD.md). Repository-specific facts remain in this repository's `.anclora/` contracts.
<!-- ANCLORA-AOS:END -->
