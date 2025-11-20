import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user/user.entity';

@Module({
  imports: [
    // Chargement des variables d'environnement
    ConfigModule.forRoot({
      isGlobal: true, // Rend le module disponible globalement
      envFilePath: '.env', // Chemin vers le fichier .env
    }),
    AuthModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT) || 5432,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [User],
      synchronize: true, // Ne pas utiliser en production
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
