import { Repository } from 'typeorm';
import { Announcement } from './announcements.entity';
import { CreateAnnouncementDto } from './dto/create-announcement.dto';
import { User } from '../user/user.entity';
export declare class AnnouncementService {
    private announcementRepo;
    private userRepo;
    constructor(announcementRepo: Repository<Announcement>, userRepo: Repository<User>);
    create(dto: CreateAnnouncementDto): Promise<Announcement>;
    findForUser(userId: number): Promise<Announcement[]>;
    findAll(): Promise<Announcement[]>;
}
