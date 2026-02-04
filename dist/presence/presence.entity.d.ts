import { User } from '../user/user.entity';
export declare enum PresenceStatus {
    PRESENT = "PRESENT",
    ABSENT = "ABSENT",
    COMPLETED = "COMPLETED",
    LATE = "LATE",
    LEAVE = "LEAVE"
}
export declare class Presences {
    id: number;
    user: User;
    date: Date;
    arrivalTime: Date | null;
    departureTime: Date | null;
    duration: number;
    status: PresenceStatus;
    observation: string | null;
    createdAt: Date;
    updatedAt: Date;
}
