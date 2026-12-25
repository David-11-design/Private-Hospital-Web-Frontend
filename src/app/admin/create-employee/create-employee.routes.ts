import { Routes } from '@angular/router';
import { CreateEmployee } from './pages/create-employee';

const routes: Routes = [
    {
        path: '',
        component: CreateEmployee
    }
];

export const CREATE_EMPLOYEE_ROUTES = routes;