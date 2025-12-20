import { Entity, ObjectIdColumn, ObjectId, Column , CreateDateColumn, UpdateDateColumn} from 'typeorm';
import { IsString, IsDate, IsBoolean } from "class-validator";
import { Logger } from '@nestjs/common';
import { BeforeInsert, AfterInsert, AfterUpdate, BeforeRemove } from 'typeorm';


@Entity()
export class Users {

  private readonly logger = new Logger(Users.name);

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
 @Column({ default: false })
  active: boolean;




  @Column()
  @IsString()
  role: string;



 // --- Hooks ---
  @BeforeInsert()
  logBeforeInsert() {
    this.logger.log(`BeforeInsert → Inserting user with email: ${this.email}`);
  }

  @AfterInsert()
  logAfterInsert() {
    this.logger.log(`AfterInsert → User created with id: ${this.id}`);
  }

  @AfterUpdate()
  logAfterUpdate() {
    this.logger.log(`AfterUpdate → User updated with id: ${this.id}`);
  }

  @BeforeRemove()
  logBeforeRemove() {
    this.logger.log(`BeforeRemove → Removing user with id: ${this.id}`);
  }


  

  





  @Column()
  @IsDate()
  createdAt: Date;

  @Column()
  @IsDate()
  updatedAt: Date;




}