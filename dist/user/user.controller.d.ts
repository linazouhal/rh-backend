import { UserService } from './user.service';
export declare class UserController {
    private userService;
    constructor(userService: UserService);
    me(req: any): Promise<import("./user.entity").User | null>;
    updateTheme(req: any, darkMode: boolean): Promise<import("./user.entity").User>;
    changePassword(req: any, password: string): Promise<import("./user.entity").User>;
    deleteAccount(req: any): Promise<import("./user.entity").User>;
    getSettings(req: any): Promise<{
        darkMode: boolean;
        language: string;
        showPerformance: boolean;
        showLeaves: boolean;
        showDepartments: boolean;
        showEmployees: boolean;
    }>;
    updateMySettings(req: any, body: any): Promise<{
        message: string;
    }>;
    test(): {
        ok: boolean;
    };
}
