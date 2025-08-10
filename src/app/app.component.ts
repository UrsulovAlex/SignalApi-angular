import { Component, inject, OnInit } from '@angular/core';
import { TodoStore } from '../store/todo.store';
import { TodoListComponent } from './todo-list/todo-list.component';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';

@Component({
  selector: 'app-root',
  imports: [ TodoListComponent, MatProgressSpinnerModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'signel-store';
  store = inject(TodoStore);

  ngOnInit() {
    this.loadTodos()
     .then(() => console.log('Todos loaded successfully'));
    
  }

  async loadTodos() {
    await this.store.loadAll();
  }

}
