import { AuthService } from './auth.service';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    signup(body: any): Promise<{
        message: string;
    }>;
    login(body: any): Promise<{
        access_token: string;
        user: {
            sub: number;
            email: string;
            role: import("../user/user.entity").UserRole;
        };
    }>;
    changePassword(req: any, body: any): Promise<{
        message: string;
    }>;
    deleteAccount(req: any): Promise<{
        message: string;
    }>;
}
