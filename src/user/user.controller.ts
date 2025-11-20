// src/user/user.controller.ts
import { Controller, Get, UseGuards, Req, Logger } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { UserService } from './user.service';
import { UserMeDto } from './dto/user-me.dto';
import { Request } from 'express';

interface RequestWithUser extends Request {
  user: {
    twitchId: string;
  };
}

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  /**
   * Récupère les informations de l'utilisateur authentifié
   * @param req Requête entrante contenant les informations utilisateur
   * @returns Les informations de l'utilisateur
   */
  @UseGuards(AuthGuard('jwt'))
  @Get('me')
  async getMe(@Req() req: RequestWithUser): Promise<UserMeDto | null> {
    //Récupérer l'utilisateur depuis la base de données via le service UserService
    // en utilisant l'identifiant Twitch présent dans req.user (ajouté par la stratégie JWT)
    try {
      const user = await this.userService.findByTwitchId(req.user.twitchId);
      if (!user) {
        return null;
      } else {
        Logger.log('Connexion effectué, utilisateur:', user);
        //Retourner les informations de l'utilisateur sous forme de DTO de user-me.dto
        return {
          id: user.id,
          twitchId: user.twitchId,
          username: user.username,
          avatar: user.avatar,
        };
      }
    } catch (error) {
      Logger.error('Erreur lors de la récupération de l\'utilisateur:', error);
      return null;
    }
  }
}
