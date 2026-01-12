import { Component, Input } from '@angular/core';
import { Task } from '../../interfaces/task.interface';
import { TaskService } from '../../services/tasks.service';

@Component({
  selector: 'app-tasks-list-task',
  templateUrl: './list-task.component.html',
  styleUrl: './list-task.component.css'
})
export class ListTaskComponent {

  @Input()
  public taskList: Task[] = [];

  constructor(private taskService: TaskService) {}

  changeTaskStatus(taskId: string): void {
    this.taskService.changeTaskStatus(taskId);
  }

  deleteTask(taskId: string): void {
    this.taskService.deleteTask(taskId);
  }

}
