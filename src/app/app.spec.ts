import { TestBed } from '@angular/core/testing';
import { App, STORAGE_KEY } from './app';

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the title and the empty message', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h2')?.textContent).toContain('Todo App');
    expect(compiled.querySelector('.empty')?.textContent).toContain('No tasks yet');
  });

  it('adds a todo and ignores empty input', () => {
    const app = TestBed.createComponent(App).componentInstance;
    app.newTodo.set('   ');
    app.addTodo();
    expect(app.todos()).toEqual([]);

    app.newTodo.set('Buy milk');
    app.addTodo();
    expect(app.todos()).toEqual([{ text: 'Buy milk', done: false }]);
    expect(app.newTodo()).toBe('');
  });

  it('toggles and deletes a todo', () => {
    const app = TestBed.createComponent(App).componentInstance;
    app.newTodo.set('Write notes');
    app.addTodo();

    app.toggleTodo(0);
    expect(app.todos()[0].done).toBe(true);

    app.deleteTodo(0);
    expect(app.todos()).toEqual([]);
  });

  it('counts remaining tasks and clears completed ones', () => {
    const app = TestBed.createComponent(App).componentInstance;
    for (const text of ['One', 'Two', 'Three']) {
      app.newTodo.set(text);
      app.addTodo();
    }
    app.toggleTodo(1);
    expect(app.remaining()).toBe(2);

    app.clearCompleted();
    expect(app.todos().map(todo => todo.text)).toEqual(['One', 'Three']);
  });

  it('adds a task when the form is submitted with Enter', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const input = compiled.querySelector('form input') as HTMLInputElement;
    input.value = 'Call mom';
    input.dispatchEvent(new Event('input'));
    compiled.querySelector('form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    expect(compiled.querySelectorAll('li').length).toBe(1);
    expect(compiled.querySelector('li label')?.textContent).toContain('Call mom');
  });

  it('saves tasks and loads them again after a reload', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.componentInstance.newTodo.set('Pay bills');
    fixture.componentInstance.addTodo();
    await fixture.whenStable();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toEqual([{ text: 'Pay bills', done: false }]);

    const reloaded = TestBed.createComponent(App).componentInstance;
    expect(reloaded.todos()).toEqual([{ text: 'Pay bills', done: false }]);
  });
});
