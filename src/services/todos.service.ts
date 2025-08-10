import { Injectable } from '@angular/core';
import { MOCKTODOS } from '../model/mock.data';
import { Todo } from '../model/todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodosService {

  async getTodos() {
    await sleep(1000); // Simulate network delay
    return MOCKTODOS;
  }

  async addTodo(todo: Partial<Todo>) {
    await sleep(1000); // Simulate network delay
    return {
      id: Math.random().toString(36).substring(2, 15), // Generate a random ID
      ...todo
    } as Todo;
  }

  async deleteTodo(id: string) {
    await sleep(1000);
  }

  async updateTodo(id: string, complete: boolean) {
    await sleep(500);
  }
}

async function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
