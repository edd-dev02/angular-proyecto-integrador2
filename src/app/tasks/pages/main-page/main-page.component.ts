import { Component } from '@angular/core';
import { TaskService } from '../../services/tasks.service';
import { Task } from '../../interfaces/task.interface';

@Component({
  selector: 'app-tasks-main-page',
  templateUrl: './main-page.component.html',
  styleUrl: './main-page.component.css'
})
export class MainPageComponent {

  constructor( private taskService: TaskService ) {}

  get tasks(): Task[] {
    return [...this.taskService.allTasks];
  }

  addTask(newTask: Task): void {
    this.taskService.addTask(newTask);
  }



}
