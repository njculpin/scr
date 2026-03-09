# Standard Operating Procedures

## Overview

This document defines how contributors work on Sunset City Racers. It covers development workflow, code review, deployment, and release processes.

---

## 1. Development Workflow

### Branch Strategy
- `main` — production-ready code, protected branch
- Feature branches: `feature/<short-description>` (e.g., `feature/racing-engine`)
- Bug fix branches: `fix/<short-description>` (e.g., `fix/brand-delete-filter`)
- No `dev` branch — all feature and fix branches are created from `main` and merge back into `main`

### Starting Work
1. Create a GitHub Issue or pick an existing one from the issue board
2. Assign yourself to the issue
3. Create a branch from `main` following the naming convention above
4. Reference the issue number in your branch name if applicable (e.g., `fix/SCR-006-remove-brand`)

### Making Changes
1. Keep commits atomic — one logical change per commit
2. Write clear commit messages: `fix: correct removeBrand filter in store` or `feat: add racing physics loop`
3. Follow the [Style Guide](STYLE_GUIDE.md) for code formatting and conventions
4. Run `npm run lint` (web) before pushing
5. Prettier formatting is enforced automatically on pre-commit

### Submitting Work
1. Push your branch to the remote repository
2. Open a Pull Request against `main`
3. Fill in the PR template with: summary, changes made, testing done, and related issues
4. Request review from at least one maintainer
5. Address all review comments before merging

---

## 2. Code Review Standards

### Reviewer Responsibilities
- Review within 48 hours of request
- Check for correctness, security, and adherence to style guide
- Verify no secrets, keys, or credentials are committed
- Ensure changes don't break existing functionality
- Leave constructive, actionable feedback

### Approval Requirements
- Minimum 1 approval from a maintainer
- All CI checks must pass (once CI is established)
- No unresolved review comments
- Merge via squash-and-merge to keep `main` history clean

---

## 3. Package-Specific Procedures

### API (`api/`)

#### Local Development
```bash
cd api
npm install
cp .env.example .env    # configure your environment variables
npm run local            # starts serverless-offline on port 8000
```

#### Adding a New Endpoint
1. Create directory: `src/functions/<entity>/<action>/`
2. Create files: `handler.ts`, `index.ts`, `schema.ts`, `mock.json`
3. Export the function from `src/functions/index.ts`
4. Follow existing handler patterns (middy wrapper, formatJSONResponse)
5. Test locally with `npx sls offline` before pushing

#### Deployment
```bash
npm run deploy           # packages and deploys to AWS
```
- Deployments require AWS credentials configured locally
- Always deploy to staging first, verify, then deploy to production
- Never deploy directly to production without staging verification

### Web (`web/`)

#### Local Development
```bash
cd web
npm install
cp .env.example .env    # configure environment variables
npm run dev              # starts Next.js dev server
```

#### Adding a New Page
1. Create file in `pages/` following Next.js file-based routing
2. Use existing page structure as template (Navbar, layout, breadcrumbs)
3. Connect to Zustand store for game state, React Context for auth/mint

### Docs (`docs/`)

#### Local Development
```bash
cd docs
npm install
npm run dev
```

#### Adding Documentation
1. Create Markdoc files in `src/pages/docs/`
2. Follow existing document structure and formatting
3. Update navigation if adding new sections

---

## 4. Environment Management

### Environment Variables
- Never commit `.env` files — they are in `.gitignore`
- Use `.env.example` as the template for required variables
- Document any new environment variables in `.env.example` with comments
- Production secrets should be managed through AWS Secrets Manager or SSM Parameter Store

### Required Environment Variables

#### API
- `FILEBASE_KEY` / `FILEBASE_SECRET` — IPFS storage via Filebase
- `ALLOWED_ORIGIN` — CORS origin for API Gateway

#### Web
- `DEV_KEY` / `PROD_KEY` — API authentication tokens
- `PRIVATE_KEY` — Wallet private key for contract deployment (dev only)
- Alchemy API keys for Polygon network access

---

## 5. Release Process

### Versioning
Follow [Semantic Versioning](https://semver.org/):
- **MAJOR** — breaking changes to game mechanics, contract interfaces, or API
- **MINOR** — new features, new endpoints, new game modes
- **PATCH** — bug fixes, performance improvements, documentation updates

### Release Checklist
1. All issues tagged for the release milestone are closed
2. `main` branch passes all checks
3. Tag the release with version number: `vX.Y.Z`
4. Deploy API to production
5. Deploy web to production
6. Deploy docs
7. Create GitHub Release with changelog

---

## 6. Incident Response

### If a Security Issue is Discovered
1. Do NOT create a public GitHub issue
2. Report privately to project maintainers
3. Maintainers assess severity and create a hotfix branch
4. Fix, review, and deploy as quickly as possible
5. Disclose publicly after the fix is deployed

---

## 7. AI-Assisted Development

### Using Claude Code and AI Agents
- AI agents operate under this SOP and the project's CLAUDE.md
- AI-generated code must pass the same review standards as human code
- AI should not have access to production credentials or deployment pipelines
- All AI-generated PRs require human review before merging
- AI agents should reference existing patterns and conventions before creating new ones
