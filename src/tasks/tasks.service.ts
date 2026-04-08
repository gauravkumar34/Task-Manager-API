import { Injectable, NotFoundException } from '@nestjs/common';
import { Task, TaskStatus } from './tasks.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ActivityLogService } from 'src/activity-log/activity-log.service';
@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task) private readonly taskrepo: Repository<Task>,
    private readonly logService: ActivityLogService,
  ) {}

  findAll(status?: TaskStatus): Promise<Task[]> {
    if (status) {
      return this.taskrepo.find({ where: { status } });
    }
    return this.taskrepo.find();
  }

  async findOne(id: string): Promise<Task> {
    const task = await this.taskrepo.findOne({ where: { id } });
    if (!task) {
      throw new NotFoundException(`Task ${id} not found!`);
    }
    return task;
  }

  async create(dto: CreateTaskDto, userId:string): Promise<Task> {
    const task = await this.taskrepo.save(this.taskrepo.create({...dto, userId}));
    // console.log(task)
    try {
      await this.logService.log(
        'TASK_CREATED',
        task.id, // ✅ ALWAYS USE THIS
        { title: task.title },
      );
    } catch (err: any) {
      // Don't throw — task was saved successfully
      // In production: push to a retry queue (Bull + Redis — Day 4 topic)
      console.error(`Activity log failed for task ${task.id}:`, err.message);
    }
    return task;
  }

  async update(id: string, status: TaskStatus): Promise<Task> {
    const task = await this.findOne(id);
    task.status = status;
    const updated = await this.taskrepo.save(task);

    try {
      await this.logService.log('TASK_UPDATED', updated.id, { status });
    } catch (err: any) {
      console.error(`Activity log failed for task ${updated.id}:`, err.message);
    }
    return updated;
  }

  async remove(id: string) {
    const task = await this.findOne(id);
    await this.taskrepo.remove(task);

    try {
      await this.logService.log('TASK_DELETED', id, { title: task.title });
    } catch (err: any) {
      console.error(`Activity log failed for task ${id}:`, err.message);
    }
  }
}
