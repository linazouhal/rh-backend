import { Presences } from '../presence/presence.entity';
export declare enum UserRole {
    EMPLOYEE = "EMPLOYEE",
    HR = "HR"
}
export declare class User {
    id: number;
    email: string;
    password: string;
    role: UserRole;
    darkMode: boolean;
    language: string;
    notifyInternal: boolean;
    notifyEmail: boolean;
    showAnnouncements: boolean;
    showPresence: boolean;
    presences: Presences[];
    showPerformance: boolean;
    showLeaves: boolean;
    showDepartments: boolean;
    showEmployees: boolean;
}
