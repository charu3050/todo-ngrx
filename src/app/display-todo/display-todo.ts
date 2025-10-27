import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Todo } from '../../model/todoModel';
import { selectTodos } from '../../store/store.selector';
import { CommonModule } from '@angular/common';
import {
  allTodo,
  completedTodo,
  deleteTodo,
  pendingTodo,
  toggleTodo,
} from '../../store/store.action';

@Component({
  selector: 'app-display-todo',
  imports: [CommonModule],
  templateUrl: './display-todo.html',
  styleUrl: './display-todo.css',
  standalone: true,
})
export class DisplayTodo {
  todo$!: Observable<Todo[]>;
  constructor(private store: Store) {
    this.todo$ = this.store.select(selectTodos);
  }
  onDeleteTodo(id: number) {
    this.store.dispatch(deleteTodo({ id }));
  }

  onChangeStatus(id: number) {
    this.store.dispatch(toggleTodo({ id: id }));
  }
  onPendingTodo() {
    this.store.dispatch(pendingTodo());
  }
  onCompletedTodo() {
    this.store.dispatch(completedTodo());
  }

  onAllTodo() {
    this.store.dispatch(allTodo());
  }
}
