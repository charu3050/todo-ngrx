import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideStore } from '@ngrx/store';
import { todoReducer } from './store/store.reducer';
import { AddTodo } from './app/add-todo/add-todo';
import { DisplayTodo } from './app/display-todo/display-todo';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AddTodo, DisplayTodo],
  template: `
    <h1>Hello from {{ name }}!</h1>
    <a target="_blank" href="https://angular.dev/overview">
      Learn more about Angular
    </a>
   <app-add-todo></app-add-todo>
   <app-display-todo></app-display-todo>

  `,
})
export class App {
  name = 'Angular';
}

bootstrapApplication(App, {
  providers: [provideStore({ todos: todoReducer })],
});
