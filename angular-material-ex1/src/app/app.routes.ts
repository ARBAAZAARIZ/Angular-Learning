import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { UserForm } from './user-form/user-form';
import { Role } from './components/role/role';

export const routes: Routes = [
    {
        path:'',redirectTo:'dashboard',pathMatch:'full'
    },
    {
        path:'dashboard',component:Dashboard
    },
    {
        path:'user-form', component:UserForm
    },
    {
        path:'roles', component:Role
    }
];
