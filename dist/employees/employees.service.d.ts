import { Repository } from 'typeorm';
import { Employee } from './employees.entity';
export declare class EmployeesService {
    private readonly repo;
    constructor(repo: Repository<Employee>);
    create(data: Partial<Employee>): Promise<Employee>;
    findAll(): Promise<Employee[]>;
    remove(id: number): Promise<import("typeorm").DeleteResult>;
    update(id: number, data: Partial<Employee>): Promise<Employee | null>;
    countEmployees(): Promise<{
        count: number;
    }>;
}
