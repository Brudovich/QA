/**
 * END-TO-END (E2E) ТЕСТИ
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

test.describe("E2E Tests - User Journeys", () => {
  // Сценарій 1: Основні операції 
  test("User scenario: Creating and managing a simple todo list", async ({
    page,
    todoPage,
  }) => {
    // Користувач відкрив застосунок і бачить порожній список
    let todos = await todoPage.listItems();
    expect(todos).toHaveLength(0);

    // Користувач додає першу задачу
    await todoPage.addTodo("Buy milk");
    todos = await todoPage.listItems();
    expect(todos).toContain("Buy milk");

    // Користувач додає ще задачу
    await todoPage.addTodo("Walk the dog");
    todos = await todoPage.listItems();
    expect(todos).toHaveLength(2);

    // Користувач позначає першу як виконану
    await todoPage.markTodoCompleted("Buy milk");

    // Користувач переглядає тільки завершені задачі
    await todoPage.filterItemsBy("Completed");
    todos = await todoPage.listItems();
    expect(todos).toContain("Buy milk");
    expect(todos).not.toContain("Walk the dog");

    // Користувач повертається до активних
    await todoPage.filterItemsBy("Active");
    todos = await todoPage.listItems();
    expect(todos).not.toContain("Buy milk");
    expect(todos).toContain("Walk the dog");
  });

  // Сценарій 2: Обробка помилок користувача
  test("User scenario: Error handling and edge cases", async ({
    page,
    todoPage,
  }) => {
    // Користувач намагається додати порожню задачу
    await page.fill(
      ".new-todo",
      ""
    );
    await page.press(".new-todo", "Enter");

    // Перевіримо, що нічого не додалось
    let todos = await todoPage.listItems();
    expect(todos).toHaveLength(0);

    // Користувач додає коректну задачу
    await todoPage.addTodo("First task");
    todos = await todoPage.listItems();
    expect(todos).toHaveLength(1);

    // Користувач тричі додає одну й ту ж задачу
    // (застосунок дозволяє дублікати)
    await todoPage.addTodo("Duplicate task");
    await todoPage.addTodo("Duplicate task");
    await todoPage.addTodo("Duplicate task");

    todos = await todoPage.listItems();
    expect(todos).toHaveLength(4);

    // Користувач видаляє одну з дублікатів
    await todoPage.removeTodo("Duplicate task");

    // Все ще залишилось 3 (одна видалена, дві залишилось)
    todos = await todoPage.listItems();
    expect(todos.filter((t) => t === "Duplicate task")).toHaveLength(2);
  });

});
