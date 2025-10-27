import {
  createFeature,
  createFeatureSelector,
  createSelector,
} from '@ngrx/store';
import { TodoState } from './store.reducer';

export const selectTodosState = createFeatureSelector<TodoState>('todos');

export const selectTodos = createSelector(selectTodosState, (state) => {
  switch (state.filter) {
    case 'completed':
      return state.todos.filter((todo) => todo.completed);
    case 'pending':
      return state.todos.filter((todo) => !todo.completed);
    default:
      return state.todos;
  }
});
