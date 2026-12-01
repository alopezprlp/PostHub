# PostHub

A React and TypeScript app for browsing users and their posts from [JSONPlaceholder](https://jsonplaceholder.typicode.com). Search by name, select a person, then choose **Add post** to publish to their feed. Both the title and the body are required.

## Run locally

Requires Node.js 20.19+ or 22.13+ and npm. From the repository root, install the dependencies and start the development server:

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`. A new post appears at the top of the selected person's feed after the API responds. Reloading the page clears it because JSONPlaceholder simulates writes.

## Quality checks

```bash
npm run build
npm run lint
npm test
```

The tests use Vitest and Testing Library with MSW intercepting HTTP requests. They cover searching by name, selecting someone in the mobile drawer, required-field validation, adding a post to the feed, and the error shown when the user list fails to load.

## Decisions

- The search filters the downloaded user list by name or username after a 300 ms pause. Each keystroke uses the same data, which keeps the search independent of network latency.
- TanStack Query caches posts by user ID. After a successful `POST /posts`, I prepend the result to that person's cached list. Users and posts have separate loading indicators and error messages.
- React Hook Form and Zod validate the title and body after trimming whitespace. Each field links to its error message so a keyboard or screen reader user can find what to fix.
- On desktop the user list sits beside the feed. On mobile the same list opens in a drawer that closes after selection. The selected person's name and **Add post** stay visible while scrolling.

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

- Add a **Retry** button to each failed list so the reader can recover from a connection issue without reloading the page and losing locally created posts.
- Add pagination to the posts feed so larger result sets can be browsed in manageable pages.
- Add a browser test that opens the mobile drawer, chooses a person, submits a post, and checks that it appears in the correct feed.

## Use of AI

- **What I asked for.** I used Codex to help configure Tailwind and shadcn/ui in Vite, implement the search and post form, and draft tests for those flows.
- **What I accepted.** I kept the separate user and post features, TanStack Query's per-user cache, and MSW for simulating both successful responses and network failures in tests.
- **What I changed.** After trying the mobile layout, I asked Codex to move **Add post** from the page header into the selected person's card and keep it visible while scrolling. That way I could see whose feed I was reading and publish without scrolling back up. I also corrected the TypeScript alias configuration to use `paths` without the deprecated `baseUrl`.
