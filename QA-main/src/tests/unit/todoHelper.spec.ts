/**
 * UNIT ТЕСТИ
 */

import { expect, test } from "@playwright/test";
import {
  validateTodoText,
  createTodo,
  toggleTodo,
  calculateStats,
  type Todo,
} from "../../utils/todoHelper";

test.describe("Unit Tests - Todo Helper Functions", () => {
  // validateTodoText перевірка чи пустий текстовий рядок або надто довгий
  test.describe("validateTodoText", () => {
    test("should return true for valid text", () => {
      expect(validateTodoText("test")).toBeTruthy();
    });

    test("should return false for empty text", () => {
      expect(validateTodoText("")).toBeFalsy();
    });

    test("should return false for text longer than 200 chars", () => {
      const longText = "loremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremlorem"; // 300 chars
      expect(validateTodoText(longText)).toBeFalsy();
    });

    test("should accept text with exactly 200 chars", () => {
      const text = "a".repeat(200);
      expect(validateTodoText(text)).toBeTruthy();
    });
  });



  // createTodo Створення задачі
  test.describe("createTodo", () => {
    test("should create a valid todo object", () => {
      const todo = createTodo("Learn TypeScript");

      expect(todo).not.toBeNull();
      expect(todo?.text).toBe("Learn TypeScript");
      expect(todo?.completed).toBe(false);
      expect(todo?.id).toBeDefined();
    });

    test("should trim whitespace from text", () => {
      const todo = createTodo("  Learn TypeScript  ");

      expect(todo?.text).toBe("Learn TypeScript");
    });

    test("should return null for invalid text", () => {
      expect(createTodo("")).toBeNull();
      expect(createTodo("   ")).toBeNull();
    });

    test("should set completed to false by default", () => {
      const todo = createTodo("Test task");

      expect(todo?.completed).toBe(false);
    });
  });

  //Переключення статусу
  test.describe("toggleTodo", () => {
    test("should toggle completed status from false to true", () => {
      const todo: Todo = {
        id: "1",
        text: "Task",
        completed: false,
      };

      const toggled = toggleTodo(todo);

      expect(toggled.completed).toBe(true);
    });

    test("should toggle completed status from true to false", () => {
      const todo: Todo = {
        id: "1",
        text: "Task",
        completed: true,
      };

      const toggled = toggleTodo(todo);

      expect(toggled.completed).toBe(false);
    });

    test("should not modify original todo", () => {
      const original: Todo = {
        id: "1",
        text: "Task",
        completed: false,
      };

      toggleTodo(original);

      expect(original.completed).toBe(false);
    });

    test("should preserve other properties", () => {
      const todo: Todo = {
        id: "test-id",
        text: "Test text",
        completed: false,
      };

      const toggled = toggleTodo(todo);

      expect(toggled.id).toBe("test-id");
      expect(toggled.text).toBe("Test text");
    });
  });



  // calculateStats - Обчислення статистики
  test.describe("calculateStats", () => {
    test("should calculate correct stats", () => {
      const todos: Todo[] = [
        { id: "1", text: "Task 1", completed: true },
        { id: "2", text: "Task 2", completed: true },
        { id: "3", text: "Task 3", completed: false },
      ];

      const stats = calculateStats(todos);

      expect(stats.total).toBe(3);
      expect(stats.completed).toBe(2);
      expect(stats.active).toBe(1);
    });

    test("should handle empty todo list", () => {
      const stats = calculateStats([]);

      expect(stats.total).toBe(0);
      expect(stats.completed).toBe(0);
      expect(stats.active).toBe(0);
    });

    test("should handle all completed todos", () => {
      const todos: Todo[] = [
        { id: "1", text: "Task 1", completed: true },
        { id: "2", text: "Task 2", completed: true },
      ];

      const stats = calculateStats(todos);

      expect(stats.total).toBe(2);
      expect(stats.completed).toBe(2);
      expect(stats.active).toBe(0);
    });

    test("should handle all active todos", () => {
      const todos: Todo[] = [
        { id: "1", text: "Task 1", completed: false },
        { id: "2", text: "Task 2", completed: false },
      ];

      const stats = calculateStats(todos);

      expect(stats.total).toBe(2);
      expect(stats.completed).toBe(0);
      expect(stats.active).toBe(2);
    });
  });
});
