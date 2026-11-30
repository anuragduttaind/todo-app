import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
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

  it('should render the title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h2')?.textContent).toContain('Todo App');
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
});
