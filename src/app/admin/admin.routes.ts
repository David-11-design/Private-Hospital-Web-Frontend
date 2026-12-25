import { Routes } from '@angular/router';
const routes: Routes = [
    {
        path: '',
        redirectTo: 'create-employee',
        pathMatch: 'full'
    },
    {
        path: 'create-employee',
        loadChildren: () =>
            import('./create-employee/create-employee.routes')
                .then(m => m.CREATE_EMPLOYEE_ROUTES)
    },
];

export const ADMIN_ROUTES = routes;