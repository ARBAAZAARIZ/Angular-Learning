import { Component } from '@angular/core';

@Component({
  selector: 'app-first',
  imports: [],
  templateUrl: './first.html',
  styleUrl: './first.scss',
})
export class First {

  arr =["angular","react","vue","svelte"];

  obj={
    id:101,
    name:"jhon",
    age:23
  }


  arrObj=[
    {id:1, name:"angular", type:"frontend"},
    {id:2, name:"nodejs", type:"backend"},
    {id:3, name:"mongodb", type:"database"}
  ]

  myImage="run.gif"

  color='green'

}
