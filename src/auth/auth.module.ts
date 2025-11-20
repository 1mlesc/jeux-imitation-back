// src/auth/auth.module.ts
import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { TwitchStrategy } from './twitch.strategy';
import { JwtStrategy } from './jwt.strategy';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { UserModule } from '../user/user.module';
import { UserController } from 'src/user/user.controller';

/**
 * Auth module qui gère l'authentification via Twitch et JWT.
 * Utilise la stratégie Twitch pour l'authentification OAuth2 et la stratégie JWT pour la gestion des tokens.
 * Importe le module utilisateur pour accéder aux services liés aux utilisateurs.
 */

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'twitch' }),
    JwtModule.registerAsync({
      inject: [],
      useFactory: () => ({
        secret: process.env.JWT_SECRET,
        signOptions: { expiresIn: '7d' },
      }),
    }),
    UserModule,
  ],
  providers: [AuthService, TwitchStrategy, JwtStrategy],
  controllers: [AuthController, UserController],
})
export class AuthModule {}
