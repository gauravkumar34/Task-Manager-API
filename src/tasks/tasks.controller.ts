import { Body, Controller, Get, Param, Post, Query, Patch, Delete, UseGuards } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { TaskStatus } from './tasks.entity';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { CurrentUser } from 'src/auth/decorators/current-user.decorator';
import { User, UserRole } from 'src/users/user.entity';
import { Roles } from 'src/auth/decorators/roles.decorator';

@Controller('tasks')
@UseGuards(JwtAuthGuard, RolesGuard) 
export class TasksController {

    constructor(private readonly taskService:TasksService){}

    @Get()
    findAll(@CurrentUser() user: User,@Query('status') status?:TaskStatus){
        return this.taskService.findAll(status);
    }

    @Post()
    createTask(@Body() dto:CreateTaskDto, @CurrentUser() user: User) {
        return this.taskService.create(dto,user.id);
    }
    
    @Get(':id')
    findOne(@Param('id') id:string){
        return this.taskService.findOne(id);
    }

    @Patch(':id/status')
    updateStatus(@Param('id') id:string, @Body('status') status:TaskStatus){
        return this.taskService.update(id, status);
    }

    @Delete(':id')
    @Roles(UserRole.ADMIN, UserRole.MANAGER)
    remove(@Param('id') id:string){
        return this.taskService.remove(id);
    }

}
