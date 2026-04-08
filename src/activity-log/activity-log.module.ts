import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { ActivityLogService } from './activity-log.service';
import { ActivityLogSchema } from './activity-log.schema';

@Module({
  imports:[
      MongooseModule.forFeature([
      { name: 'ActivityLog', schema: ActivityLogSchema }, // 👈 REQUIRED
    ])],
  providers: [ActivityLogService],
  exports:[MongooseModule,ActivityLogService],
  controllers: []
})
export class ActivityLogModule {}
