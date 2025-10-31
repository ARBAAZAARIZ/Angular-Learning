import { Component } from '@angular/core';

@Component({
  selector: 'app-second',
  imports: [],
  templateUrl: './second.html',
  styleUrl: './second.scss',
})
export class Second {

  col='red';

  cols="color:yellow; font-size:30px; background-color:black; text-decoration:underLine;";

  sclass="c1"

  mclass="c1 c2 c3"


  data:any;

fun(name:any){
this.data=name;
}



}
