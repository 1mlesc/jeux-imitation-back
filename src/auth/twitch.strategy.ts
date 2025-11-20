// src/auth/twitch.strategy.ts
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-twitch-new';
import { Logger } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { Inject } from '@nestjs/common';
import { TwitchProfile } from '../interfaces/index';

@Injectable()
// Définition de la stratégie Twitch
export class TwitchStrategy extends PassportStrategy(Strategy, 'twitch') {
  constructor(
    @Inject(UserService)
    private readonly userService: UserService,
  ) {
    // Configuration de la stratégie avec les informations d'identification de l'application Twitch
    super({
      clientID: process.env.TWITCH_CLIENT_ID,
      clientSecret: process.env.TWITCH_CLIENT_SECRET,
      callbackURL: process.env.TWITCH_CALLBACK_URL,
      scope: 'user_read',
    });
  }

  /**
   * Valide l'utilisateur Twitch lors de l'authentification
   * @param accessToken Token d'accès
   * @param refreshToken Token de rafraîchissement
   * @param profile TwitchProfile
   * @returns Le profile utilisateur ou une exception en cas d'erreur
   */
  async validate(
    accessToken: string,
    refreshToken: string,
    profile: TwitchProfile,
  ): Promise<any> {
    Logger.log('Connexion twitch détecter :', profile);

    //Vérifier si l'utilisateur existe dans la base de données
    //Sinon on le créer
    try {
      let user = await this.userService.findByTwitchId(profile.id);

      if (!user) {
        user = await this.userService.create({
          twitchId: profile.id,
          username: profile.display_name,
        });
      }

      //Modifier dans la base de donnée si les informations ont changé
      if (user.username !== profile.display_name) {
        user.username = profile.display_name;
        await this.userService.update(user.id, { username: user.username });
      }

      //Retourner un objet utilisateur
      return {
        twitchId: profile.id,
        username: profile.display_name,
        avatar: profile.profile_image_url,
        accessToken,
        refreshToken,
      };
    } catch (error) {
      Logger.error('Erreur lors de la validation de l\'utilisateur Twitch:', error);
      throw error;
    }
  }
}
