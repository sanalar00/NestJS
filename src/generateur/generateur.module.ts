import { Module } from '@nestjs/common';
import { GenerateurRepository } from './generateur.repository';
import { GenerateurService } from './generateur-service.service';
import { GenerateurController } from './generateur.controller';

@Module({
  providers: [GenerateurRepository, GenerateurService],
  controllers: [GenerateurController],
  exports: [GenerateurService],
})
export class GenerateurModule {}
