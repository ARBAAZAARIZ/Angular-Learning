import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { First } from './first/first';
import { Second } from './second/second';
import { Calc } from './calc/calc';
import { Third } from './third/third';

@Component({
  selector: 'app-root',
  // imports: [RouterOutlet,First,Second,Calc],
  // imports: [RouterOutlet,Calc],
  imports: [RouterOutlet,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('first-angular-project');
}
