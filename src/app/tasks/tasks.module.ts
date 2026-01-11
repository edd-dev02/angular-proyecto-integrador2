import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainPageComponent } from './pages/main-page/main-page.component';
import { AddTaskComponent } from './components/add-task/add-task.component';
import { ListTaskComponent } from './components/list-task/list-task.component';



@NgModule({
  declarations: [
    MainPageComponent,
    AddTaskComponent,
    ListTaskComponent
  ],
  imports: [
    CommonModule
  ],
  exports: [
    MainPageComponent,
    AddTaskComponent,
    ListTaskComponent
  ]
})
export class TasksModule { }
