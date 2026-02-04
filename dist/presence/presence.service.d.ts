import { Repository } from 'typeorm';
import { Presences } from './presence.entity';
import { User } from '../user/user.entity';
export declare class PresencesService {
    private readonly presenceRepo;
    private readonly userRepo;
    constructor(presenceRepo: Repository<Presences>, userRepo: Repository<User>);
    private getToday;
    pointerArrival(userId: number): Promise<Presences>;
    pointerDeparture(userId: number): Promise<Presences>;
    getTodayPresence(userId: number): Promise<Presences | null>;
    getPresencesByUser(userId: number): Promise<Presences[]>;
    getStats(userId: number): Promise<{
        days: number;
        hours: number;
        late: number;
    }>;
    getPresencesForRH(date?: string): Promise<Presences[]>;
    getStatsForRH(date?: string): Promise<{
        present: number;
        late: number;
        absent: number;
    }>;
}
