import { Component } from '@angular/core';
import{CommonModule} from '@angular/common'
import {FormsModule} from '@angular/forms'
import {Store} from '@ngrx/store'
import { addTodo } from '../../store/store.action';

@Component({
  selector: 'app-add-todo',
  imports: [CommonModule,FormsModule],
  templateUrl: './add-todo.html',
  styleUrl: './add-todo.css',
  standalone:true
})
export class AddTodo {
 
  addTodoValue:string =''

  constructor(private store :Store){}

  onAdd(){
   const trimmedvalue = this.addTodoValue.trim()
   if(trimmedvalue){
     this.store.dispatch(addTodo({title:trimmedvalue}))
   }
   this.addTodoValue = ' '
  }
}
