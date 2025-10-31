import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-role-dialog',
  standalone: true,
  imports: [

    CommonModule,
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule

  ],
  templateUrl: './role-dialog.html',
  styleUrl: './role-dialog.scss',
})
export class RoleDialog {
  constructor(private dialogRef: MatDialogRef<RoleDialog>){}

    roleName = '';
  description = '';

  save(){
   console.log('Saving:', this.roleName, this.description);  
   this.dialogRef.close({ roleName: this.roleName, description: this.description });
  }
}
