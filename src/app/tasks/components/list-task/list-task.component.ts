import { Component, Input } from '@angular/core';
import { Task } from '../../interfaces/task.interface';

@Component({
  selector: 'app-tasks-list-task',
  templateUrl: './list-task.component.html',
  styleUrl: './list-task.component.css'
})
export class ListTaskComponent {

  @Input()
  public taskList: Task[] = [];

}
