import { AnnouncementService } from './announcements.service';
import { CreateAnnouncementDto } from './dto/create-announcement.dto';
export declare class AnnouncementController {
    private service;
    constructor(service: AnnouncementService);
    create(dto: CreateAnnouncementDto): Promise<import("./announcements.entity").Announcement>;
    findMine(req: any): Promise<import("./announcements.entity").Announcement[]>;
    findAll(): Promise<import("./announcements.entity").Announcement[]>;
}
