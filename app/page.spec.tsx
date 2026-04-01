import { render, screen } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";

import Home from "@/app/page";

const server = setupServer(
  http.get("http://localhost:3000/api", () =>
    HttpResponse.json({ message: "Hello from mocked API" }),
  ),
);

beforeAll(() => {
  server.listen({ onUnhandledRequest: "error" });
});

afterEach(() => {
  server.resetHandlers();
});

afterAll(() => {
  server.close();
});

describe("Home page", () => {
  it("renders the message returned by the API", async () => {
    render(await Home());

    expect(screen.getByText("Hello from mocked API")).toBeInTheDocument();
  });
});
