import { afterEach, describe, expect, it, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from "./App";
import { server } from "./test/setup";
import { http, HttpResponse } from "msw";

function renderApp() {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  return render(
    <QueryClientProvider client={client}>
      <App />
    </QueryClientProvider>,
  );
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  Object.defineProperty(window, "scrollY", { configurable: true, value: 0 });
});

describe("PostHub", () => {
  it("makes the main content the target of the first keyboard link", async () => {
    const user = userEvent.setup();
    renderApp();
    const skipLink = screen.getByRole("link", { name: "Skip to main content" });
    const main = screen.getByRole("main");

    await user.tab();
    expect(skipLink).toHaveFocus();
    expect(main).toHaveAttribute("tabindex", "-1");
    expect(skipLink).toHaveAttribute("href", `#${main.id}`);
    await user.keyboard("{Enter}");
    await waitFor(() => expect(window.location.hash).toBe(`#${main.id}`));
  });

  it("shows users and their posts", async () => {
    renderApp();
    expect(await screen.findByText("A test post")).toBeInTheDocument();
  });

  it("filters people by name", async () => {
    const user = userEvent.setup();
    renderApp();
    const desktopUsers = within(
      screen.getByRole("region", { name: "Desktop user list" }),
    );
    await desktopUsers.findByRole("button", { name: /Ervin Howell/ });
    await user.type(
      desktopUsers.getByRole("textbox", { name: "Search users" }),
      "Ervin",
    );
    expect(
      desktopUsers.getByRole("button", { name: /Leanne Graham/ }),
    ).toBeInTheDocument();
    await waitFor(() => {
      expect(
        desktopUsers.getByRole("button", { name: /Ervin Howell/ }),
      ).toBeInTheDocument();
      expect(
        desktopUsers.queryByRole("button", { name: /Leanne Graham/ }),
      ).not.toBeInTheDocument();
    });
  });

  it("closes the people drawer after choosing a user", async () => {
    const user = userEvent.setup();
    renderApp();
    await screen.findByText("A test post");
    await user.click(screen.getByRole("button", { name: /choose person/i }));
    const drawer = await screen.findByRole("dialog");
    await user.click(
      within(drawer).getByRole("button", { name: /Ervin Howell/ }),
    );
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
    );
  });

  it("opens the composer from the selected-user card action", async () => {
    const user = userEvent.setup();
    renderApp();
    await screen.findByText("A test post");
    await user.click(screen.getByRole("button", { name: /add post/i }));
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
  });

  it("shows the back-to-top button after scrolling and returns to the top on click", async () => {
    const user = userEvent.setup();
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({ matches: false }));
    Object.defineProperty(window, "scrollY", { configurable: true, value: 0 });

    renderApp();
    expect(
      screen.queryByRole("button", { name: "Back to top" }),
    ).not.toBeInTheDocument();

    Object.defineProperty(window, "scrollY", {
      configurable: true,
      value: 450,
    });
    fireEvent.scroll(window);
    const button = await screen.findByRole("button", { name: "Back to top" });
    await user.click(button);
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });

    Object.defineProperty(window, "scrollY", {
      configurable: true,
      value: 100,
    });
    fireEvent.scroll(window);
    await waitFor(() =>
      expect(
        screen.queryByRole("button", { name: "Back to top" }),
      ).not.toBeInTheDocument(),
    );
  });

  it("validates required fields and adds a created post", async () => {
    const user = userEvent.setup();
    renderApp();
    await screen.findByText("A test post");
    await user.click(screen.getByRole("button", { name: /add post/i }));
    await user.click(screen.getByRole("button", { name: /publish post/i }));
    const titleInput = screen.getByRole("textbox", { name: "Title" });
    expect(await screen.findByText("A title is required.")).toBeInTheDocument();
    expect(titleInput).toHaveAttribute("aria-invalid", "true");
    expect(titleInput).toHaveAttribute("aria-describedby", "post-title-error");
    expect(titleInput).toHaveFocus();
    expect(screen.getByLabelText("Your post")).toHaveAccessibleDescription(
      "Write something before publishing.",
    );
    await user.type(screen.getByLabelText("Title"), "A brand new story");
    await user.type(screen.getByLabelText("Your post"), "Written just now.");
    await user.click(screen.getByRole("button", { name: /publish post/i }));
    expect(await screen.findByText("A brand new story")).toBeInTheDocument();
  });

  it("shows an error when users cannot be loaded", async () => {
    server.use(
      http.get("https://jsonplaceholder.typicode.com/users", () =>
        HttpResponse.error(),
      ),
    );
    renderApp();
    expect(await screen.findByText("Couldn’t load people")).toBeInTheDocument();
  });
});
