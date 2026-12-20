import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreateEmployee } from './pages/create-employee';

const routes: Routes = [
    {
        path: '',
        component: CreateEmployee
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class CreateEmployeeRoutingModule { }