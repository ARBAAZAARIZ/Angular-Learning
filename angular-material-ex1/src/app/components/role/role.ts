import { Component, ViewChild } from '@angular/core';
import { RoleService } from '../../services/role-service';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { CommonModule } from '@angular/common';
import { DialogModule } from '@angular/cdk/dialog';
import { FormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { RoleDialog } from './role-dialog/role-dialog';
import { MatIcon } from "@angular/material/icon";
import { RoleEditDialog } from './role-edit-dialog/role-edit-dialog';

@Component({
  selector: 'app-role',
  standalone: true,
  imports: [CommonModule, 
    MatTableModule, 
    MatSortModule, 
    DialogModule, 
    FormsModule, 
    MatDialogModule, 
    MatIcon],
  templateUrl: './role.html',
  styleUrl: './role.scss',
})
export class Role {
  displayedColumns: string[] = ['roleId', 'roleName', 'description', 'createdByName', 'modifiedByName', 'status', 'createdAt', 'modifiedAt', 'actions'];
  dataSource = new MatTableDataSource<any>();
  errorData: any;

  @ViewChild(MatSort) sort!: MatSort;

  constructor(private service: RoleService, private dialog: MatDialog) {
    this.loadActiveRolesData();
  }

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
  }

  loadActiveRolesData() {
    this.service.loadAllActiveRoles().subscribe({
      next: (res: any) => {
        this.dataSource.data = res;
        console.log('Fetched roles:', res);
      },
      error: (err) => {
        this.errorData = err;
        this.dataSource.data = [];
        console.error('Error fetching roles:', err);
      }
    })
  }

  announceSortChange(event: any): void {
    console.log('Sort changed:', event);
  }



  openDialog(): void {
    const dialogRef = this.dialog.open(RoleDialog, {
      width: '400px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Dialog result:', result);
        this.service.createNewRole(result).subscribe({
          next: (res) => {
            console.log('Role created successfully:', res);
            this.loadActiveRolesData(); // Refresh the roles list
          },
          error: (err) => {
            console.error('Error creating role:', err);
          }
        })
      }
    });
  }


  editRole(element: any): void {
    console.log('Edit clicked for:', element);
    const dialogRef = this.dialog.open(RoleEditDialog, {
      width: '400px',
      data: element
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Edit Dialog result:', result);
        this.service.editRole(element.roleId, result).subscribe({
          next: (res) => {
            console.log('Role Updated successfully:', res);
            this.loadActiveRolesData(); // Refresh the roles list
          },
          error: (err) => {
            console.error('Error creating role:', err);
          }
        });
      }
    });

  }



  softDelete(element: any): void {
    console.log('Delete clicked for:', element);
    this.service.softDeleteRole(element.roleId).subscribe({
      next: (res) =>{
        console.log('Role soft-deleted successfully:', res);
        this.loadActiveRolesData(); // Refresh the roles list
      },
      error: (err) =>{
        console.error('Error soft-deleting role:', err);
      }
    })
  }


  toogleStatus(element: any): void{
    console.log('Toogle status clicked for:', element);
    this.service.toogleRoleStatus(element.roleId).subscribe({
      next: (res) =>{
        console.log('Role status toggled successfully:', res);
        this.loadActiveRolesData(); // Refresh the roles list
      },
      error: (err) =>{
        console.error('Error toggling role status:', err);
      }
    })
  }




}