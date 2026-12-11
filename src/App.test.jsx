import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { describe } from "vitest";

const mockProjects = [
    { id: "1", title: "project 1", description: "This is the first project" },
    { id: "2", title: "project 2", description: "This is the second project" },
    { id: "3", title: "project 3", description: "This is the third project" }
];

beforeEach(() => {
    vi.spyOn(globalThis, "fetch").mockImplementation((url, options) => {
        if (options?.method === "POST") {
            const body = JSON.parse(options.body);
            return Promise.resolve({
                ok: true,
                json: async () => ({ id: "4", ...body })
            });
        }
        return Promise.resolve({
            ok: true,
            json: async() => mockProjects,
        });
    });
});

afterEach(() => {
    vi.restoreAllMocks();
}); 

   describe("Personal Project Showcase App", () => {
    test("renders the header and initial projects from API", async () => {
        render(<App />);

        expect(
            screen.getByRole("heading", { name: "Personal Project Showcase App" })
        ).toBeInTheDocument();

        expect(await screen.findByText("project 1")).toBeInTheDocument();
        expect(await screen.findByText("project 2")).toBeInTheDocument();
        expect(await screen.findByText("project 3")).toBeInTheDocument();
    });

    test("adds a new project when the form is submitted", async () => {
        render(<App />);

        await screen.findByText("project 1");

        await userEvent.type(screen.getByLabelText(/Title/i), "Calculator App");
        await userEvent.type(
            screen.getByLabelText(/Description/i),
            "A simple calculator app built with html and css"
        );
        await userEvent.click(screen.getByRole("button", { name: /add project/i }));

        expect(await screen.findByText("Calculator App")).toBeInTheDocument();
        expect(
            await screen.findByText("A simple calculator app built with html and css")
        ).toBeInTheDocument();
    });

    test("filters displayed projects dynamically as user types in search bar", async () => {
        const user = userEvent.setup();
        render(<App />);

        await screen.findByText("project 1");

        const searchInput = screen.getByPlaceholderText(/search projects/i);
        await user.type(searchInput, "project 2");

        await waitFor(() => {
            expect(screen.queryByText("project 1")).not.toBeInTheDocument();
            expect(screen.getByText("project 2")).toBeInTheDocument();
            expect(screen.queryByText("project 3")).not.toBeInTheDocument();
        });
    });
});