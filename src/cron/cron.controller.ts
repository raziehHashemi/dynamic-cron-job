import { Body, Controller, Get, Patch } from '@nestjs/common';
import { CronService } from './cron.service';

@Controller('cron')
export class CronController {
    constructor(private readonly svc: CronService) { }

    @Get()
    async get() {
        return this.svc.getHelloCron();
    }

    @Patch()
    async patch(@Body() body: { cron?: string; tz?: string; active?: boolean }) {
        // Example body: { "cron": "*/5 * * * * *" }  (every 5 seconds)
        return this.svc.updateHelloCron(body.cron!, body.tz, body.active);
    }
}
