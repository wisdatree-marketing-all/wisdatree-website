# Proposal

## Why

The repository's current README is an AI Studio template and does not explain the Wisdatree website, its two divisions, local development, deployment, content ownership, or safe environment configuration. Contributors and operators currently have to infer these details from source and generated output, while live-looking API key values in local environment files create a secret-handling risk.

## What Changes

- Replace the generic README with project-specific setup, architecture, routing, content, and deployment documentation.
- Add focused documentation under `docs/` for development, architecture, deployment, environment configuration, content maintenance, and security.
- Document the distinction between source files, `public/` templates and SEO assets, and GitHub Pages `dist`/`docs` outputs.
- Add repository-wide secret-handling guidance and operational tasks for exposing and rotating credentials.
- Keep the documentation change separate from application behavior and generated deployment artifacts.

## Capabilities

### New Capabilities

None. This change adds documentation and maintainer guidance only.

### Modified Capabilities

None. No existing runtime, API, or user-facing requirements change.

## Impact

- Affected documentation: `README.md` and new files under `docs/`.
- Affected maintainer workflows: local preview, build, GitHub Pages deployment, environment configuration, content updates, and secret rotation.
- Application source and OpenSpec behavior remain unchanged.
