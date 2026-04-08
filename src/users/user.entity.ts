import { Task } from "src/tasks/tasks.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

export enum UserRole {
    ADMIN = 'ADMIN',
    USER = 'USER',
    MANAGER = 'MANAGER'
}

@Entity('users')
export class User {

    @PrimaryGeneratedColumn('uuid')
    id:string;

    @Column({unique:true})
    email:string;

    @Column()
    password:string;

    @Column({type:'enum', enum:UserRole, default:UserRole.USER})
    role:UserRole;

    @OneToMany(()=>Task, (task) => task.user)
    tasks:Task[];
}