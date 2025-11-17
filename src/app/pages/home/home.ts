import { Component } from '@angular/core';
import { Todo } from '../../proj/todo/todo';
import { Counter } from "../../proj/counter/counter";

@Component({
  selector: 'app-home',
  imports: [Todo, Counter],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
