import { Component } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-user-form',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule,
    ReactiveFormsModule,
    CommonModule,
    MatCardModule
  ],
  templateUrl: './user-form.html',
  styleUrl: './user-form.scss',
})
export class UserForm {


  form!:FormGroup;

  submittedData:any = null;

  constructor(private fb:FormBuilder){
this.form = this.fb.group({
  name: [''],
  email: [''],
  phone: [''],
  subscribe: [false],
  acceptTerms: [false]
});
  }

  submitForm(){
    this.submittedData = this.form.value;
  }

}
