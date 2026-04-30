# Dev→Main Promotion Workflow Design

## Context

The HelloWorld repo currently has a single `main` branch. This change introduces
a `dev→main` promotion workflow: all active development happens on `dev`, and `main`
is only updated when the user explicitly says "publish."

## Git Structure

- `main` — production branch; only updated via publish
- `dev` — active development; all kangentic worktrees branch from here
- `tmp/main-checkout/` — permanent git worktree of `main`, gitignored; used as
  the Docker build context for the production container

## Docker Compose — Dual Stacks

Two fully independent stacks, each with its own nginx + app containers and Docker
network:

| Service | Port | Build context |
|---------|------|---------------|
| `nginx-dev` | 8080 | `.` (current working dir = dev branch) |
| `app-dev` | internal | `./app` |
| `nginx-main` | 8081 | `./tmp/main-checkout/` |
| `app-main` | internal | `./tmp/main-checkout/app` |

The `nginx` Dockerfile (at `nginx/Dockerfile`) copies paths relative to its build
context, so both containers use the same Dockerfile with different contexts.

## Kangentic Changes

- **`.kangentic/config.json`**: `defaultBaseBranch` changed from `"main"` to `"dev"`
  (local file, gitignored — edit in place, no commit needed)
- **`.claude/settings.json` Ship It hook**: commits uncommitted changes to dev,
  then stops. Task stays in Ship It. Does NOT move to Done.

## Publish Workflow (manual, user-triggered)

When the user says "publish", Claude will:
1. Identify all tasks in the Ship It column
2. `git -C tmp/main-checkout merge dev`
3. `git -C tmp/main-checkout push origin main`
4. `docker compose up --build nginx-main app-main -d`
5. Move every Ship It task to Done in kangentic

## Bootstrap Sequence (one-time)

Since there is no `dev` branch yet, this task's changes are implemented in the
current kangentic worktree, committed, and then merged directly to `main`. After
that, `dev` is created from the updated `main` and becomes the base for all future
kangentic worktrees.
