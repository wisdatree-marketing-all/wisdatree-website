# Tasks

## 1. Root Documentation

- [ ] 1.1 Replace `README.md` with project-specific Wisdatree setup and overview documentation, and verify that prerequisites, install, dev, lint, build, and preview commands match `package.json`.
- [ ] 1.2 Add a documentation index or README links for architecture, development, deployment, configuration, content, and security guides, and verify every relative link resolves.
- [ ] 1.3 Add explicit instructions to revoke and rotate any exposed API credentials, and verify no real credential value appears in tracked documentation or examples.

## 2. Developer and Architecture Guides

- [ ] 2.1 Create `docs/DEVELOPMENT.md` covering local setup, scripts, Windows helpers, preview behavior, lint/build checks, and repository conventions; verify each command and path from the guide exists.
- [ ] 2.2 Create `docs/ARCHITECTURE.md` mapping `src/`, `public/`, `dist/`, `docs/`, routing, React view state, data modules, and component boundaries; verify references against the repository.
- [ ] 2.3 Create `docs/CONFIGURATION.md` documenting `.env.example`, ignored environment files, build-time variables, and placeholder-only key examples; verify that no secret value is disclosed.

## 3. Operations and Maintenance Guides

- [ ] 3.1 Create `docs/DEPLOYMENT.md` covering GitHub Actions, GitHub Pages, build output, custom domain files, and `docs/` versus `dist/` publishing behavior; verify the workflow and commands match `.github/workflows/deploy.yml`.
- [ ] 3.2 Create `docs/CONTENT-MAINTENANCE.md` covering course, care, contact, policy, social, route, SEO, and public asset update locations; verify each documented source path exists.
- [ ] 3.3 Create `docs/SECURITY.md` covering credential handling, secret revocation, rotation, repository scanning, and `.gitignore` behavior; verify the guide contains placeholder values only.

## 4. Documentation Verification

- [ ] 4.1 Run a Markdown and relative-link review across `README.md` and `docs/`, and verify all linked repository paths and commands are accurate.
- [ ] 4.2 Run `npm run lint` and `npm run build`, and verify the documentation-only change introduces no source or build failures.
- [ ] 4.3 Review `git diff --stat` and the documentation diff, and verify no application code, generated assets, or secret values are included.
