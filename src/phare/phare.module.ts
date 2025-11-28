import {  Module } from '@nestjs/common';
import { PhareRepository } from './phare.repository';
import { PhareService } from './phare-service.service';
import { PhareController } from './phare.controller';
import { GenerateurModule } from '../generateur/generateur.module';


@Module({
  imports: [GenerateurModule],
  providers: [PhareRepository, PhareService],
  controllers: [PhareController],
  exports: [PhareService],
})
export class PhareModule {}
