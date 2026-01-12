import { Component, EventEmitter, Output } from '@angular/core';
import { Task } from '../../interfaces/task.interface';
import { v4 as uuid } from 'uuid';

@Component({
  selector: 'app-taks-add-task',
  templateUrl: './add-task.component.html',
  styleUrl: './add-task.component.css'
})
export class AddTaskComponent {

  @Output()
  public onNewTask: EventEmitter<Task> = new EventEmitter();

  public newTask: Task = {
    id: uuid(),
    title: '',
    completed: false
  }

  public emitTask(): void {

    if(this.newTask.title.length === 0) return;

    this.onNewTask.emit(this.newTask);

    this.newTask = { id: uuid(), title: '', completed: false };
  }

}
