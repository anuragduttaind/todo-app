import { Component, computed, effect, signal } from '@angular/core';

export interface Todo {
  text: string;
  done: boolean;
}

// Key used to save the list in the browser, so tasks stay after a reload
export const STORAGE_KEY = 'todo-app.todos';

function loadTodos(): Todo[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as Todo[]) : [];
  } catch {
    return [];
  }
}

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  newTodo = signal('');

  todos = signal<Todo[]>(loadTodos());

  remaining = computed(() => this.todos().filter(todo => !todo.done).length);

  constructor() {
    // Save the list every time it changes
    effect(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.todos()));
    });
  }

  addTodo() {
    const text = this.newTodo().trim();

    if (text === '') {
      return;
    }

    this.todos.update(list => [
      ...list,
      { text, done: false }
    ]);

    this.newTodo.set('');
  }

  toggleTodo(index: number) {
    this.todos.update(list =>
      list.map((item, i) =>
        i === index
          ? { ...item, done: !item.done }
          : item
      )
    );
  }

  deleteTodo(index: number) {
    this.todos.update(list =>
      list.filter((_, i) => i !== index)
    );
  }

  clearCompleted() {
    this.todos.update(list => list.filter(item => !item.done));
  }
}
