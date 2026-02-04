import { EmployeesService } from './employees.service';
export declare class EmployeesController {
    private readonly service;
    constructor(service: EmployeesService);
    addEmployee(body: any): Promise<import("./employees.entity").Employee>;
    getEmployees(): Promise<import("./employees.entity").Employee[]>;
    deleteEmployee(id: string): Promise<import("typeorm").DeleteResult>;
    updateEmployee(id: string, body: any): Promise<import("./employees.entity").Employee | null>;
    countEmployees(): Promise<{
        count: number;
    }>;
}
