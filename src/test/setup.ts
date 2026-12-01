import "@testing-library/jest-dom/vitest";
import { afterAll, afterEach, beforeAll } from "vitest";
import { setupServer } from "msw/node";
import { http, HttpResponse } from "msw";

export const testUsers = [
  {
    id: 1,
    name: "Leanne Graham",
    username: "Bret",
    email: "leanne@example.com",
    company: { name: "Romaguera-Crona" },
  },
  {
    id: 2,
    name: "Ervin Howell",
    username: "Antonette",
    email: "ervin@example.com",
    company: { name: "Deckow-Crist" },
  },
];
export const testPosts = [
  { id: 1, userId: 1, title: "A test post", body: "Hello from the community." },
];

export const server = setupServer(
  http.get("https://jsonplaceholder.typicode.com/users", () =>
    HttpResponse.json(testUsers),
  ),
  http.get("https://jsonplaceholder.typicode.com/posts", ({ request }) => {
    const userId = new URL(request.url).searchParams.get("userId");
    return HttpResponse.json(
      testPosts.filter((post) => String(post.userId) === userId),
    );
  }),
  http.post("https://jsonplaceholder.typicode.com/posts", async ({ request }) =>
    HttpResponse.json({ id: 101, ...((await request.json()) as object) }),
  ),
);

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
