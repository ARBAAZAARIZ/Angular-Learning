import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-third',
  imports: [CommonModule,FormsModule],
  templateUrl: './third.html',
  styleUrl: './third.scss',
})
export class Third {

  value = true;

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

  num : number=0;

  result:any;


  



}
