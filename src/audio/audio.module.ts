import { Module } from '@nestjs/common';
import { AudioRepository } from './audio.repository';
import { AudioService } from './audio-service.service';
import { AudioController } from './audio.controller';
import { GenerateurModule } from '../generateur/generateur.module';

@Module({
  imports: [GenerateurModule],
  providers: [AudioRepository, AudioService],
  controllers: [AudioController],
  exports: [AudioService]

})
export class AudioModule {}
