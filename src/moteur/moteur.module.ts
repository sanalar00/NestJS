import {  Module } from '@nestjs/common';
import { MoteurRepository } from './moteur.repository';
import { MoteurService } from './moteur-service.service';
import { MoteurController } from './moteur.controller';


@Module({
  providers: [MoteurRepository, MoteurService],
  controllers: [MoteurController],
  exports: [MoteurService],
})
export class MoteurModule {}
