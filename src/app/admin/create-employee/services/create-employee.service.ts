import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreateEmployeeRequest, AsignEmployeeRoleRequest } from '../request/index.request';

@Injectable({
  providedIn: 'root'
})
export class CreateEmployeeService {
    constructor(private readonly http: HttpClient) {}
    private url = 'http://localhost:3000/admin';

    postCreateEmployeeService(dto: CreateEmployeeRequest): Observable<CreateEmployeeRequest>{
        return this.http.post<CreateEmployeeRequest>(`${this.url}/create-employee`, dto);
    }

    getEmployeesService(){
        return this.http.get(`${this.url}/get-employees`);
    }

    postAsignEmployeeRoleService(dto: AsignEmployeeRoleRequest): Observable<AsignEmployeeRoleRequest>{
        return this.http.post<AsignEmployeeRoleRequest>(`${this.url}/asign-employee-role`, dto);
    }

    getSpecialitiesService(){
        return this.http.get(`${this.url}/get-specialities`);
    }
}