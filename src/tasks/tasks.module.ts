import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Task } from './tasks.entity';
import { MongooseModule } from '@nestjs/mongoose';
import { ActivityLogService } from 'src/activity-log/activity-log.service';
import { ActivityLogModule } from 'src/activity-log/activity-log.module';
import { UsersModule } from 'src/users/users.module';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports:[TypeOrmModule.forFeature([Task]),ActivityLogModule,AuthModule],
  providers: [TasksService, ActivityLogService],
  exports:[],
  controllers: [TasksController]
})
export class TasksModule {}
