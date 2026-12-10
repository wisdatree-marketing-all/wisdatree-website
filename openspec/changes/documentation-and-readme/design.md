# Design

## Context

The repository is a Vite-powered React site with source in `src/`, static SEO and route files in `public/`, and deployment assets currently represented by both `dist/` and tracked `docs/` output. See `proposal.md` for the motivation. The documentation must describe observed behavior without rewriting or compiling the application.

## Goals / Non-Goals

**Goals:**

- Make the root README useful to developers, maintainers, and non-technical operators.
- Separate concise onboarding from deeper maintenance documentation.
- Document source ownership, build output, routing, environment variables, deployment, content updates, and secret safety.
- Preserve and link the existing public route, SEO, and contact information accurately.
- Keep secrets and generated build artifacts out of operational instructions.

**Non-Goals:**

- Redesign or rename application routes.
- Change deployment providers or the GitHub Actions workflow.
- Modify source components or generated assets.
- Document AI Studio, GitHub, or Vite features beyond repository-specific usage.

## Decisions

- **Keep `README.md` as the canonical quick-start.** It will cover prerequisites, install, development, build, preview, deployment summary, project structure, and documentation links. Detailed topics belong in `docs/`.
- **Use one topic per documentation file under `docs/`.** Proposed files are `DEVELOPMENT.md`, `ARCHITECTURE.md`, `DEPLOYMENT.md`, `CONFIGURATION.md`, `CONTENT-MAINTENANCE.md`, and `SECURITY.md`.
- **Treat `src/` as the source of truth for application behavior and content data.** Static route shells and SEO files in `public/` must be described as deployment inputs, while `dist/` and tracked `docs/` output must be described as generated or published artifacts.
- **Document secrets as local configuration, never as committed values.** The `.env.example` placeholder remains the configuration contract. The README and security guide must direct users to revoke exposed credentials and rotate them outside the repository.
- **Use commands that match the package scripts and Windows helpers.** The primary commands are `npm install`, `npm run dev`, `npm run lint`, `npm run build`, and `npm run preview`; `START_WEBSITE.bat` previews the existing `dist/` output through `preview_server.cjs`.
- **Avoid duplicating contact, course, and policy data in prose.** Documentation will point to `src/data/*.ts` and explain that data changes belong there rather than in README examples.

Alternatives considered:

- Keeping all information in README: rejected because it would become difficult to scan and maintain.
- Adding separate API documentation: rejected because the current source contains no application API integration.
- Using generated JSDoc or component documentation: rejected because repository-level workflows and static routing are the immediate knowledge gaps.

## Risks / Trade-offs

- **Tracked build output can become stale relative to source** -> Document source/build/publish relationships and require a build verification before deployment.
- **Multiple environment files (`.env`, `.env.local`) may confuse contributors** -> `.gitignore` already excludes `.env*` except `.env.example`; documentation will identify `.env.example` as the only template.
- **A live-looking credential may already have been exposed** -> Mark it for immediate provider-side revocation and rotation; do not reproduce or preserve the credential in documentation.
- **Route behavior differs between hash navigation and direct static routes** -> Document both the React view state and public route shells, and avoid implying every hash view has a separate code entry point.

## Migration Plan

1. Create or replace documentation files.
2. Verify commands and paths against `package.json`, Vite configuration, scripts, workflows, and source.
3. Review documentation for copied secrets or stale output references.
4. Validate Markdown links and run available lint/build checks.
5. Publish documentation changes through the normal Git workflow.
