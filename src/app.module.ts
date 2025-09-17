import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CronModule } from './cron/cron.module';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASS || 'aligh1375??@',
      database: process.env.DB_NAME || 'dynamic_cron',
      autoLoadEntities: true,
      synchronize: true, // demo only; use migrations in prod
      logging: false,
    }),
    CronModule,
  ],
})
export class AppModule { }
