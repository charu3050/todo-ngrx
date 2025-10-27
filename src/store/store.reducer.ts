import { createReducer, on } from '@ngrx/store';
import { Todo } from '../model/todoModel';
import {
  addTodo,
  allTodo,
  completedTodo,
  deleteTodo,
  pendingTodo,
  toggleTodo,
} from './store.action';

export interface TodoState {
  todos: Todo[];
  filter:'all'| 'completed'|'pending'
}

export const initialState: TodoState = {
  todos: [],
  filter:'all'
};

export const todoReducer = createReducer(
  initialState,
  on(addTodo, (state, { title }) => ({
    ...state,
    todos: [...state.todos, { id: Date.now(), title, completed: false }],
  })),
  on(deleteTodo, (state, { id }) => ({
    ...state,
    todos: state.todos.filter((todo) => todo.id !== id),
  })),
  on(toggleTodo, (state, { id }) => ({
    ...state,
    todos: state.todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ),
  })),
  on(pendingTodo, (state) :TodoState=> ({
    ...state,
    filter:'pending'
  })),
  on(completedTodo, (state):TodoState => ({
    ...state,
    filter:'completed',
  })),
  on(allTodo, (state):TodoState => ({
    ...state,
    filter:'all',
  }))
);
