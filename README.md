# PostHub

A small responsive community feed built as a React + TypeScript technical exercise. Browse people, search by name, read their posts, and publish a post of your own.

## Run locally

```bash
npm install
npm run dev
```

The app uses the public [JSONPlaceholder API](https://jsonplaceholder.typicode.com). It does not persist created posts remotely; newly created posts are added to the current in-memory query cache.

## Quality checks

```bash
npm run build
npm run lint
npm test
```

## Decisions

- Vite, React, TypeScript, Tailwind CSS v4 and shadcn/ui keep the setup small while supporting a polished responsive UI.
- TanStack Query owns server state, loading/error states, caching and local insertion after the simulated create call.
- Fetch is sufficient for these three endpoints, so no extra HTTP client is needed.
- React Hook Form and Zod keep required-field validation explicit and accessible.
- Vitest, Testing Library and MSW verify visible behavior without relying on the live API.
- The layout is a single-page dashboard; routing and global state libraries would add little value for this scope.

## Project structure

```text
src/
├── components/
│   ├── layout/       # App shell
│   ├── shared/       # Reusable error and empty states
│   └── ui/           # shadcn/ui primitives
├── features/
│   ├── users/        # User API, types, query hook, list/search/item
│   └── posts/        # Post API, types, schema, query/mutation hooks and UI
├── lib/              # API client and TanStack Query client
├── test/             # MSW test server and handlers
├── App.tsx           # Feature composition
└── main.tsx          # Providers and app entry point
```

## With more time

- Add retry controls and finer-grained network error messaging.
- Add pagination or infinite scrolling for the full feed.
- Add user profile details, keyboard navigation polish, and visual regression coverage.
- Add an end-to-end test against the built app and deploy a live preview.

## Use of AI

AI was used during the exercise as required. I asked it to help plan the stack and implementation sequence, configure Tailwind and shadcn/ui, and build the user search, post feed, validated composer, and tests. I accepted the lightweight feature structure, TanStack Query for server state, and Testing Library/MSW for behavior-focused tests. I reviewed and corrected the generated configuration for the installed TypeScript 6 version by keeping the `@/*` paths alias without deprecated `baseUrl`, and checked the implementation against the actual shadcn component APIs and project build.

## Progress

The work is organized as incremental commits so the setup, application, tests, and documentation can be reviewed separately.

## Candidate details

- City and country: to be completed by the candidate.
- English level: to be completed by the candidate.
- Time spent: to be completed by the candidate after the exercise.
