import { Column, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('cron_schedules')
export class CronSchedule {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    // Logical name of the task; we’ll use only one: "hello.job"
    @Column({ type: 'text', unique: true })
    jobName!: string;

    // Standard cron expression (use 6 fields for seconds)
    @Column({ type: 'text' })
    cron!: string; // e.g. "*/10 * * * * *"

    // IANA timezone, e.g. "UTC", "Asia/Tehran"
    @Column({ type: 'text', default: 'UTC' })
    tz!: string;

    @Column({ type: 'boolean', default: true })
    active!: boolean;

    @UpdateDateColumn()
    updatedAt!: Date;
}
