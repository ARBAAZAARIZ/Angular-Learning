import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-form-template-driven1',
  imports: [FormsModule,CommonModule],
  templateUrl: './form-template-driven1.html',
  styleUrl: './form-template-driven1.scss',
})
export class FormTemplateDriven1 {

  checkData(data:any){
    console.log(data);
  }

}
