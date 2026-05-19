/**
 * Утилітарні функції для роботи з задачами
 * Це чистий код без залежностей - ідеально для Unit тестів
 */

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

/**
 * Валідує текст задачі
 */
export function validateTodoText(text: string): boolean {
  return text.trim().length > 0 && text.length <= 200;
}

/**
 * Генерує унікальний ID для задачі
 */
export function generateTodoId(): string {
  return `todo-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Створює нову задачу
 */
export function createTodo(text: string): Todo | null {
  if (!validateTodoText(text)) {
    return null;
  }

  return {
    id: generateTodoId(),
    text: text.trim(),
    completed: false,
  };
}

/**
 * Позначає задачу як виконану/невиконану
 */
export function toggleTodo(todo: Todo): Todo {
  return {
    ...todo,
    completed: !todo.completed,
  };
}





/**
 * Обчислює статистику для списку задач
 */
export function calculateStats(todos: Todo[]) {
  return {
    total: todos.length,
    completed: todos.filter((t) => t.completed).length,
    active: todos.filter((t) => !t.completed).length,
  };
}
