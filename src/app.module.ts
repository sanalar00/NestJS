import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MoteurModule } from './moteur/moteur.module';
import { GenerateurModule } from './generateur/generateur.module';
import { PhareModule } from './phare/phare.module';
import { AudioModule } from './audio/audio.module';
import { VehiculeModule } from './vehicule/vehicule.module';
import { Global } from '@nestjs/common';
import { MessageController } from './message/message.controller';
import { MessageModule } from './message/message.module';
import { UsersModule } from './users/users.module';

import { TypeOrmModule } from '@nestjs/typeorm';
import { Message } from './message/message.entity';
import { Users } from './users/users.entity';

@Global() 

@Module({
  imports: [TypeOrmModule.forRoot({
type: 'mongodb', // Déclare que c'est MongoDB
host: 'localhost', // L'adresse de ton serveur MongoDB
port: 27017, // Le port de MongoDB
database: 'test', // Nom de la base de données

entities: [Message, Users], // Liste des entités
synchronize: true, // Synchroniser les entités avec la BD
}), MoteurModule, GenerateurModule, PhareModule, AudioModule, VehiculeModule , MessageModule, UsersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
