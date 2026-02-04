import { PresencesService } from './presence.service';
export declare class PresencesController {
    private readonly service;
    constructor(service: PresencesService);
    arrival(req: any): Promise<import("./presence.entity").Presences>;
    departure(req: any): Promise<import("./presence.entity").Presences>;
    today(req: any): Promise<import("./presence.entity").Presences | null>;
    history(req: any): Promise<import("./presence.entity").Presences[]>;
    stats(req: any): Promise<{
        days: number;
        hours: number;
        late: number;
    }>;
    getAllForRH(req: any): Promise<import("./presence.entity").Presences[]>;
    getStatsRH(req: any): Promise<{
        present: number;
        late: number;
        absent: number;
    }>;
}
