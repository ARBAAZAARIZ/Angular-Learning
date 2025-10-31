import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-pipes',
  imports: [CommonModule],
  templateUrl: './pipes.html',
  styleUrl: './pipes.scss',
})
export class Pipes {

  name: string = 'Angular Pipes Example';

  dt: Date =new Date();

  amt=2300;

  
  arrObj=[
    {
      name:'Massstech',
      city:'Hyd',
      type:'IT'
    },
    {
      name:'Google',
      city:'MUM',
      type:'Service'

    },
    {
      name:'Meta',
      city:'KOL',
      type:'Product'
    },
    {
      name:'Microsoft',
      city:'DEL',
      type:'Software'
    }
    
  ]

  col="green";

}


