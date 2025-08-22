import { CronCommand, CronJob } from 'cron';

export default class CronTask {
  static async newJob(second: string, minutes: string, hours: string, dayOfMonth: string, month: string, dayOfWeek: string, callback: CronCommand) {
    return new CronJob(`${second} ${minutes} ${hours} ${dayOfMonth} ${month} ${dayOfWeek}`, callback, null, true, 'America/El_Salvador');
  }
}
