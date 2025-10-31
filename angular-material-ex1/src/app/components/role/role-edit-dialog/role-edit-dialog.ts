import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
@Component({
  selector: 'app-role-edit-dialog',
  imports: [  CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDialogModule],
  templateUrl: './role-edit-dialog.html',
  styleUrl: './role-edit-dialog.scss',
})
export class RoleEditDialog {

   roleName = '';
  description = '';

  constructor(
    private dialogRef: MatDialogRef<RoleEditDialog>,
    @Inject(MAT_DIALOG_DATA) public data:any
  ){
    this.roleName=data?.roleName || '',
    this.description=data?.description || ''
  }

  update(){
    console.log("update role modal called ");
    
    this.dialogRef.close(
     {
      roleName: this.roleName,
      description: this.description
     }
    );
  }

}
