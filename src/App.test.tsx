import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, test } from "vitest";

import App from "./App";

/** Render the full application with all providers and the router. */
function renderApp() {
  return render(<App />);
}

/** Type a task title into the form and submit it. */
function addTask(title: string) {
  const input = screen.getByTestId("task-input-field");
  fireEvent.change(input, { target: { value: title } });
  fireEvent.click(screen.getByTestId("task-submit-btn"));
}

beforeEach(() => {
  // Keep each test independent: tasks are persisted in localStorage.
  localStorage.clear();
});

describe("App", () => {
  test("renders the to-do list application", () => {
    renderApp();

    expect(screen.getByTestId("task-form")).toBeInTheDocument();
    expect(screen.getByTestId("task-input-field")).toHaveAttribute(
      "placeholder",
      "Add task...",
    );
    expect(screen.getByText(/You're all caught up!/i)).toBeInTheDocument();
    expect(screen.getByTestId("total-tasks-count")).toHaveTextContent(
      "0 tasks",
    );
  });

  test("adds a task", () => {
    renderApp();

    addTask("Buy milk");

    const items = screen.getAllByTestId("todo-item");
    expect(items).toHaveLength(1);
    expect(within(items[0]).getByText("Buy milk")).toBeInTheDocument();
    expect(screen.getByTestId("total-tasks-count")).toHaveTextContent(
      "1 task",
    );
    expect(screen.getByTestId("open-tasks-count")).toHaveTextContent("1 open");
    expect(screen.queryByTestId("empty-todos-message")).not.toBeInTheDocument();
  });

  test("prevents adding an empty task", () => {
    renderApp();

    fireEvent.change(screen.getByTestId("task-input-field"), {
      target: { value: "   " },
    });
    fireEvent.click(screen.getByTestId("task-submit-btn"));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please add a task description.",
    );
    expect(screen.queryByTestId("todo-item")).not.toBeInTheDocument();
    expect(screen.getByTestId("total-tasks-count")).toHaveTextContent(
      "0 tasks",
    );
  });

  test("marks a task as completed", () => {
    renderApp();

    addTask("Walk the dog");

    const checkbox = screen.getByTestId("task-completed-checkbox");
    expect(checkbox).not.toBeChecked();

    fireEvent.click(checkbox);

    expect(checkbox).toBeChecked();
    expect(screen.getByTestId("completed-tasks-count")).toHaveTextContent(
      "1 complete",
    );
    expect(screen.getByTestId("open-tasks-count")).toHaveTextContent("0 open");
  });

  test("deletes a task", () => {
    renderApp();

    addTask("Task to delete");
    expect(screen.getAllByTestId("todo-item")).toHaveLength(1);

    fireEvent.click(screen.getByRole("button", { name: "Delete todo" }));

    expect(screen.queryByTestId("todo-item")).not.toBeInTheDocument();
    expect(screen.getByTestId("empty-todos-message")).toBeInTheDocument();
    expect(screen.getByTestId("total-tasks-count")).toHaveTextContent(
      "0 tasks",
    );
  });
});
