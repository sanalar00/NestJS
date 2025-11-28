import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { MessageDTO } from './message.DTO';
import { MessageService } from './message.service';

@Controller('message')
export class MessageController {

constructor(private readonly service: MessageService) {}
@Get()
listMessages() {
    return { message: 'Hello from NestJS!' };
}



@Get("/:id")
GetMessage(@Param("id") id: string ) {
    console.log(id);
    return id;
 }



@Post()
createMessage(@Body() body: MessageDTO) {
    console.log(body);
    return body;
}
}