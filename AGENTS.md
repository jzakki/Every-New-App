# Every-New-App Agent Instructions

This project uses the Compound Engineering workflow. Agents should preserve useful context as they work so the project becomes easier to improve over time.

## Project

Every-New-App is a Next.js application deployed on Vercel from the GitHub repository `jzakki/Every-New-App`.

## Default Workflow

Use this loop for meaningful product or code changes:

1. Brainstorm the user-facing problem, goal, scope, and success criteria.
2. Plan the implementation before editing code.
3. Work in small, focused changes.
4. Review for bugs, regressions, missing tests, and deployment risk.
5. Polish by running the app and checking the user experience.
6. Compound by documenting reusable lessons in `docs/solutions/` when a pattern, bug, or decision will matter again.

For tiny changes, keep the workflow lightweight, but still leave the repo clearer than you found it.

## Project Structure

- `src/app/` contains the Next.js App Router routes and global styles.
- `public/` contains static assets.
- `docs/brainstorms/` stores requirements and product thinking.
- `docs/plans/` stores implementation plans.
- `docs/solutions/` stores reusable learnings and solved patterns.
- `STRATEGY.md` describes the product direction.
- `CONCEPTS.md` defines project vocabulary.

## Engineering Preferences

- Prefer existing Next.js, React, TypeScript, and Tailwind patterns already in the repo.
- Keep changes scoped to the user request.
- Run `npm run lint` before committing code changes.
- Run `npm run build` before deployment-sensitive changes.
- Do not commit `.next/`, `node_modules/`, environment secrets, or local machine files.

## Git And Deployment

- Default branch: `main`.
- GitHub remote: `https://github.com/jzakki/Every-New-App.git`.
- Production deployment: Vercel at `https://every-new-app.vercel.app/`.
