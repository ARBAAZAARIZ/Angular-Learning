import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-form-reactive1',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './form-reactive1.html',
  styleUrl: './form-reactive1.scss',
})
export class FormReactive1 {

  myform = new FormGroup({

    name:new FormControl('',[Validators.required,Validators.minLength(3),Validators.pattern('[a-zA-Z ]*')]),
    contact : new FormControl('',[Validators.required,Validators.minLength(10),Validators.maxLength(10)])

  }); 

  check (data:any){
    console.log(data);
    
  }

  get name(){
    return this.myform.controls.name;
  }

  get contact(){
    return this.myform.controls.contact;
  }

}
