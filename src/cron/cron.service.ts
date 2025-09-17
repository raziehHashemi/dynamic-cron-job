import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CronSchedule } from './cron-schedule.entity';
import { Repository } from 'typeorm';
import { DynamicCronService } from './dynamic-cron.service';


@Injectable()
export class CronService {
    constructor(
        @InjectRepository(CronSchedule)
        private readonly repo: Repository<CronSchedule>,
        @Inject(forwardRef(() => DynamicCronService))
        private readonly dynamic: DynamicCronService,
    ) { }

    /**
     * Ensure a default schedule exists for "hello.job"
     */
    async seedIfEmpty() {
        let row = await this.repo.findOne({ where: { jobName: 'hello.job' } });
        if (!row) {
            row = this.repo.create({
                jobName: 'hello.job',
                cron: '*/10 * * * * *',
                tz: 'UTC',
                active: true,
            });
            await this.repo.save(row);
        }
        await this.dynamic.upsert(row);
    }

    async updateHelloCron(cron: string, tz?: string, active?: boolean) {
        const row = await this.repo.findOneOrFail({ where: { jobName: 'hello.job' } });
        if (cron !== undefined) row.cron = cron;
        if (tz !== undefined) row.tz = tz;
        if (active !== undefined) row.active = active;
        await this.repo.save(row);

        if (row.active) {
            await this.dynamic.upsert(row);
        } else {
            await this.dynamic.remove(row);
        }
        return row;
    }

    async getHelloCron() {
        return this.repo.findOne({ where: { jobName: 'hello.job' } });
    }
}
