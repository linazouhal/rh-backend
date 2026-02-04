import { Repository } from 'typeorm';
import { User } from './user.entity';
export declare class UserService {
    private userRepo;
    constructor(userRepo: Repository<User>);
    findByEmail(email: string): Promise<User | null>;
    findById(id: number): Promise<User | null>;
    updateTheme(id: number, darkMode: boolean): Promise<User>;
    changePassword(id: number, password: string): Promise<User>;
    deleteUser(id: number): Promise<User>;
    getSettings(userId: number): Promise<{
        darkMode: boolean;
        language: string;
        showPerformance: boolean;
        showLeaves: boolean;
        showDepartments: boolean;
        showEmployees: boolean;
    }>;
    updateSettings(userId: number, body: any): Promise<{
        message: string;
    }>;
}
