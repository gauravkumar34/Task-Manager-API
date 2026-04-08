import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ActivityLog } from './activity-log.schema';

@Injectable()
export class ActivityLogService {
  constructor(
    @InjectModel(ActivityLog.name)
    private readonly logModel: Model<ActivityLog>,
  ) {}

  async log(action: string, entityId: string, metadata?: Record<string, any>) {
    await this.logModel.create({ action, entityId, metadata });
  }
}