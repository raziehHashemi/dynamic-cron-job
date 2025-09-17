import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CronSchedule } from './cron-schedule.entity';
import { CronService } from './cron.service';
import { DynamicCronService } from './dynamic-cron.service';
import { CronController } from './cron.controller';

@Module({
    imports: [TypeOrmModule.forFeature([CronSchedule])],
    providers: [CronService, DynamicCronService],
    controllers: [CronController],
    exports: [CronService],
})
export class CronModule { }
