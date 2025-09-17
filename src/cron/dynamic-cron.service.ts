import { forwardRef, Inject, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { SchedulerRegistry } from '@nestjs/schedule';
import { CronJob, CronTime } from 'cron';
import { CronSchedule } from './cron-schedule.entity';
import { CronService } from './cron.service';

@Injectable()
export class DynamicCronService implements OnModuleInit {
    private readonly logger = new Logger(DynamicCronService.name);

    constructor(
        private readonly registry: SchedulerRegistry,
        @Inject(forwardRef(() => CronService))
        private readonly cronSvc: CronService,
    ) { }

    async onModuleInit() {
        // boot: ensure there’s at least one schedule row and schedule it
        await this.cronSvc.seedIfEmpty();
    }

    async upsert(row: CronSchedule) {
        const name = this.runtimeName(row);
        if (!row.active) return this.remove(row);

        if (!this.registry.doesExist('cron', name)) {
            const job = new CronJob(
                row.cron,
                async () => {
                    // 👇 your task: just say hello
                    console.log(`[${new Date().toISOString()}] hello`);
                },
                null,
                false,
                row.tz || 'UTC',
            );
            this.registry.addCronJob(name, job);
            job.start();
            this.logger.log(`Started job "${name}" → ${row.cron} (${row.tz})`);
        } else {
            const job = this.registry.getCronJob(name);
            job.setTime(new CronTime(row.cron, row.tz || 'UTC'));
            job.start();
            this.logger.log(`Rescheduled job "${name}" → ${row.cron} (${row.tz})`);
        }
    }

    async remove(row: CronSchedule) {
        const name = this.runtimeName(row);
        if (!this.registry.doesExist('cron', name)) return;
        const job = this.registry.getCronJob(name);
        job.stop();
        this.registry.deleteCronJob(name);
        this.logger.log(`Removed job "${name}"`);
    }

    private runtimeName(row: CronSchedule) {
        // stable unique name (could also be just row.id)
        return `${row.jobName}:${row.id}`;
    }
}
