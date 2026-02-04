import { User } from '../user/user.entity';
export declare class Announcement {
    id: number;
    title: string;
    content: string;
    targetUser: User;
    createdAt: Date;
}
