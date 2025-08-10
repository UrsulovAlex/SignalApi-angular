import { Component, effect, inject, viewChild } from '@angular/core';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatButtonToggleChange, MatButtonToggleGroup, MatButtonToggleModule} from '@angular/material/button-toggle';
import {MatSelectModule} from '@angular/material/select';
import {MatInputModule} from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { TodosFilter, TodoStore } from '../../store/todo.store';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-todo-list',
  imports: [MatFormFieldModule, MatButtonToggleModule, MatSelectModule, MatListModule, MatIconModule, MatInputModule, NgStyle],
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent {
  store = inject(TodoStore);
  filter = viewChild.required(MatButtonToggleGroup);

  constructor() {
    effect(() => {  
      const filter = this.filter();
      filter.value = this.store.filter();
    })
  }

  async addTodo(title: string) {
    await this.store.addTodo(title.trim());
  }

  async deleteTodo(id: string, event: MouseEvent) {
    event.stopPropagation();
    await this.store.deleteTodo(id);
  }

  async toggleTodo(id: string, complete: boolean) {
    await this.store.updateTodo(id, complete);
  }

  filterTodos(event: MatButtonToggleChange) {
    const filter  = event.value as TodosFilter;

    this.store.updateFilter(filter);
  }
}
