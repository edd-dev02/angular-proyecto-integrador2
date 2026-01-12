import { Injectable } from '@angular/core';
import { Task } from '../interfaces/task.interface';
import { v4 as uuid } from 'uuid'

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private taskList: Task[] = [
    {
      id: uuid(),
      title: 'Repasar conceptos clave del framework o lenguaje en estudio',
      completed: false
    },
    {
      id: uuid(),
      title: 'Resolver un bug o mejorar una funcionalidad existente',
      completed: false
    },
    {
      id: uuid(),
      title: 'Refactorizar código para mejorar legibilidad y mantenimiento',
      completed: false
    },
    {
      id: uuid(),
      title: 'Escribir comentarios o documentación básica del proyecto',
      completed: false
    },
    {
      id: uuid(),
      title: 'Realizar un commit con un mensaje claro en Git/GitHub',
      completed: false
    }
  ];

  constructor() { }

  get allTasks(): Task[] {

    return this.taskList;

  }

  addTask(task: Task): void {

    this.taskList.unshift(task);

  }

  deleteTask(id: string): void {

    this.taskList = this.taskList.filter(task => task.id !== id);

  }

  changeTaskStatus(id: string): void {

    const taskIndex = this.taskList.findIndex(task => task.id === id);

    if(this.taskList[taskIndex].completed) {
      this.taskList[taskIndex].completed = false;
      return;
    }

    this.taskList[taskIndex].completed = true;



  }



}
