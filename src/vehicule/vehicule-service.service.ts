import { Injectable } from '@nestjs/common';
import { MoteurService } from '../moteur/moteur-service.service';
import { GenerateurService } from '../generateur/generateur-service.service';
import { PhareService } from '../phare/phare-service.service';
import { AudioService } from '../audio/audio-service.service';
import { VehiculeRepository } from './vehicule.repository';

@Injectable()
export class VehiculeService {
  constructor(
    private moteur: MoteurService,
    private generateur: GenerateurService,
    private phare: PhareService,
    private audio: AudioService,
    private repo: VehiculeRepository,
  ) {}

  run() {
    return {
      moteur: this.moteur.demarrer(),
      generateur: this.generateur.produireEnergie(),
      phare: this.phare.allumer(),
      audio: this.audio.jouer(),
      vehicule: this.repo.operate(),
    };
  }
}
