// src/auth/auth.controller.ts
import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * Point de départ pour l'authentification Twitch
   * @return Démarre le flux d'authentification Twitch
   */
  @Get('twitch')
  @UseGuards(AuthGuard('twitch'))
  twitchAuth() {}

  /**
   * Point de rappel après l'authentification Twitch
   * @param req Requête entrante contenant les informations utilisateur
   * @param res Réponse sortante pour rediriger l'utilisateur
   * @return Redirige l'utilisateur avec le token JWT dans l'URL du front-end
   */

  @Get('twitch/callback')
  @UseGuards(AuthGuard('twitch'))
  async twitchAuthCallback(@Req() req, @Res() res) {
    const frontendUrl = process.env.FRONTEND_URL;
    const user = req.user;
    const jwtToken = this.authService.generateJwt(user);
    res.redirect(`${frontendUrl}/login?token=${jwtToken}`);
  }
}
