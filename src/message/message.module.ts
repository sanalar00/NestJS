import { Module } from '@nestjs/common';
import { MessageService } from './message.service';
import { MessageController } from './message.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Message } from './message.entity';
import { ChatGateway } from './chat/chat.gateway';

@Module({
imports: [TypeOrmModule.forFeature([Message])],
providers: [MessageService, ChatGateway],
controllers: [MessageController],
})
export class MessageModule {}
