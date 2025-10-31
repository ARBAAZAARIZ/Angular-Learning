import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChildCom } from '../child-com/child-com';

@Component({
  selector: 'app-parent-com',
  standalone: true,
  imports: [FormsModule, ChildCom],
  templateUrl: './parent-com.html',
  styleUrl: './parent-com.scss',
})
export class ParentCom {
  
  ngOnInit(): void {
    console.log('Parent component ' + this.data.num1 + ' ' + this.data.num2);
  }
  
  data = {
    num1: 0,
    num2: 0
  };

  
  

  
}
