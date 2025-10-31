import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calc',
  imports: [FormsModule],
  templateUrl: './calc.html',
  styleUrl: './calc.scss',
})
export class Calc {

  num1:number=0;
  num2:number=0;
  result:number=0

  operation:any;
  col:any;

  calculate(){
    if(this.operation === 'add'){
      this.result = this.num1 + this.num2;
this.col='red';
    }else if(this.operation === 'subtract'){
      this.col='blue';
      this.result = this.num1 - this.num2;
    }else if(this.operation === 'multiply'){
      this.col='green';
      this.result = this.num1 * this.num2;
    }else if(this.operation === 'divide'){
      this.col='brown';
      if(this.num2 !== 0){
        this.result = this.num1 / this.num2;
      }else{
        alert("Cannot divide by zero");
      }
  }


  }


}
