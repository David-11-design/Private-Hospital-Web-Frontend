import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreateEmployeeModule } from './create-employee/create-employee.module';

const routes: Routes = [
    {
        path: '',
        redirectTo: 'create-employee',
        pathMatch: 'full'
    },
    {
        path: 'create-employee',
        loadChildren: () =>
            import('./create-employee/create-employee.module')
                .then(m => m.CreateEmployeeModule)
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class AdminRoutingModule { }