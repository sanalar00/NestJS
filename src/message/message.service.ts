import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message } from './message.entity';
import { InternalServerErrorException } from '@nestjs/common';

@Injectable()
export class MessageService {
constructor(@InjectRepository(Message) private messageRepository: Repository<Message>)
{}

async create(content: string, status: string): Promise<Message> {
try {
const message = this.messageRepository.create({ content, status });
await this.messageRepository.save(message);
return message;
} catch (error) {
console.error("Error during save operation:", error);
throw new InternalServerErrorException("Failed to save the message");
}
}




}