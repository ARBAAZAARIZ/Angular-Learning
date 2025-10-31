import { Routes } from '@angular/router';
import { First } from './first/first';
import { Third } from './third/third';
import { Calc } from './calc/calc';
import { Second } from './second/second';
import { Pnf } from './pnf/pnf';
import { ParentCom } from './parent-com/parent-com';
import { Pipes } from './pipes/pipes';
import { FormTemplateDriven1 } from './form-template-driven1/form-template-driven1';
import { FormReactive1 } from './form-reactive1/form-reactive1';
import { ApiConsumingEx1 } from './api-consuming-ex1/api-consuming-ex1';

export const routes: Routes = [

    {
        path:'',redirectTo:'home',pathMatch:'full'
    },
    {
        path: 'home',component:First
    },
    {
       path:'dir',component:Third 
    },
    {
        path:'calc', component:Calc
    },
    {
        path:'thrd', component:Second
    },
    {
        path:'parent', component:ParentCom
    },
    {
        path:'pipes', component:Pipes
    },{
        path: 'tempdriveform', component:FormTemplateDriven1
    },
    {
        path:'reactiveform', component:FormReactive1
    },
    {
        path:'api-consuming-ex1', component:ApiConsumingEx1
    },
    {
        path:'**', component:Pnf
    }
];
