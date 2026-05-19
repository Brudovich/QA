/**
 * INTEGRATION ТЕСТИ
 */

import { test as base, expect } from "@playwright/test";
import { TodoPage } from "../../pages/TodoPage";


const test = base.extend<{ todoPage: TodoPage }>({
  todoPage: async ({ page }, use) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();
    await use(todoPage);
  },
});

test.describe("Integration Tests - TodoPage Class", () => {
  // додавання задач
  test.describe("Adding todos", () => {
    test("should add a single todo", async ({ todoPage }) => {
      await todoPage.addTodo("Learn Integration Testing");

      const todos = await todoPage.listItems();
      expect(todos).toContain("Learn Integration Testing");
    });

    test("should add multiple todos", async ({ todoPage }) => {
      const tasksToAdd = [
        "Task 1",
        "Task 2",
        "Task 3",
      ];

      for (const task of tasksToAdd) {
        await todoPage.addTodo(task);
      }

      const todos = await todoPage.listItems();
      expect(todos).toHaveLength(3);

      for (const task of tasksToAdd) {
        expect(todos).toContain(task);
      }
    });

    test("should track correct count after adding todos", async ({
      todoPage,
    }) => {
      await todoPage.addTodo("First task");
      let count = await todoPage.listSize();
      expect(count).toBe(1);

      await todoPage.addTodo("Second task");
      count = await todoPage.listSize();
      expect(count).toBe(2);

      await todoPage.addTodo("Third task");
      count = await todoPage.listSize();
      expect(count).toBe(3);
    });
  });

  // Позначення задач як виконаних
  test.describe("Marking todos as completed", () => {
    test("should mark todo as completed", async ({ todoPage }) => {
      await todoPage.addTodo("Complete me");
      await todoPage.markTodoCompleted("Complete me");

      // Після позначення, задача переміщується у відфільтрований список
      await todoPage.filterItemsBy("completed");
      const completedTodos = await todoPage.listItems();

      expect(completedTodos).toContain("Complete me");
    });

    test("should show correct count of active todos after completion",
      async ({ todoPage }) => {
        await todoPage.addTodo("Task 1");
        await todoPage.addTodo("Task 2");
        await todoPage.addTodo("Task 3");

        let initialCount = await todoPage.listSize();
        expect(initialCount).toBe(3);

        // Позначаємо одну як виконану
        await todoPage.markTodoCompleted("Task 1");

        // Фільтруємо активні
        await todoPage.filterItemsBy("active");
        const activeTodos = await todoPage.listItems();

        expect(activeTodos).toHaveLength(2);
        expect(activeTodos).not.toContain("Task 1");
      }
    );
  });

  // Видалення задач
  test.describe("Removing todos", () => {
    test("should remove a todo", async ({ todoPage }) => {
      await todoPage.addTodo("Task to remove");
      await todoPage.removeTodo("Task to remove");

      const todos = await todoPage.listItems();
      expect(todos).not.toContain("Task to remove");
    });

    test("should correctly update count after removing todo", async ({
      todoPage,
    }) => {
      await todoPage.addTodo("Task 1");
      await todoPage.addTodo("Task 2");

      let count = await todoPage.listSize();
      expect(count).toBe(2);

      await todoPage.removeTodo("Task 1");

      count = await todoPage.listSize();
      expect(count).toBe(1);

      const todos = await todoPage.listItems();
      expect(todos).toEqual(["Task 2"]);
    });

    test("should remove multiple todos", async ({ todoPage }) => {
      const tasks = ["Remove 1", "Remove 2", "Remove 3"];

      for (const task of tasks) {
        await todoPage.addTodo(task);
      }

      let count = await todoPage.listSize();
      expect(count).toBe(3);

      // Видаляємо перші два
      await todoPage.removeTodo("Remove 1");
      await todoPage.removeTodo("Remove 2");

      count = await todoPage.listSize();
      expect(count).toBe(1);

      const todos = await todoPage.listItems();
      expect(todos).toEqual(["Remove 3"]);
    });
  });

  // Фільтрування задач
  test.describe("Filtering todos", () => {
    // Спільна підготовка для тестів фільтрування
    test.beforeEach(async ({ todoPage }) => {
      await todoPage.addTodo("Learn Playwright");
      await todoPage.addTodo("Cycle training");
      await todoPage.addTodo("Go to supermarket");

      // Позначаємо деякі як виконані
      await todoPage.markTodoCompleted("Learn Playwright");
      await todoPage.markTodoCompleted("Cycle training");
    });

    test("should show all todos when 'All' filter is active", async ({
      todoPage,
    }) => {
      await todoPage.filterItemsBy("All");
      const todos = await todoPage.listItems();

      expect(todos).toHaveLength(3);
    });

    test("should show only active todos with 'Active' filter", async ({
      todoPage,
    }) => {
      await todoPage.filterItemsBy("Active");
      const todos = await todoPage.listItems();

      expect(todos).toHaveLength(1);
      expect(todos).toContain("Go to supermarket");
    });

    test("should show only completed todos with 'Completed' filter",
      async ({ todoPage }) => {
        await todoPage.filterItemsBy("Completed");
        const todos = await todoPage.listItems();

        expect(todos).toHaveLength(2);
        expect(todos).toContain("Learn Playwright");
        expect(todos).toContain("Cycle training");
      }
    );
  });

});
