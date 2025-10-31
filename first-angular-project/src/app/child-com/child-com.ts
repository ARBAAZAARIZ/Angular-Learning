import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-child-com',
  standalone: true,
  templateUrl: './child-com.html',
  styleUrl: './child-com.scss',
})
export class ChildCom implements OnChanges {
  @Input() childData: any;
  result: number = 0;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['childData'] && this.childData) {
      console.log('childData changed:', this.childData);
      this.result = this.childData.num1 + this.childData.num2;
      
    }
  }
}
