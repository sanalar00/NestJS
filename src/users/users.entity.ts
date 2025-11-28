import { Entity, ObjectIdColumn, ObjectId, Column } from 'typeorm';
import { IsString, IsDate } from "class-validator";

@Entity()
export class Users {
@ObjectIdColumn()
id: ObjectId;
@Column()
@IsString()
password: string;
@Column()
@IsString()
email: string;
@Column()
@IsString()
status: string;
}