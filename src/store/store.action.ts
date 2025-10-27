import { createAction, props } from "@ngrx/store";




export const addTodo = createAction('[Todo] Add Todo',props<{title:string}>())

export const deleteTodo = createAction('[Todo] DeleteTodo',props<{id:number}>())

export const toggleTodo = createAction('[Todo] toggleTodo',props<{id:number}>())

export const pendingTodo = createAction('[Todo] pendingTodo')

export const completedTodo = createAction('[Todo] completedTodo')

export const allTodo = createAction('[Todo] allTodo')