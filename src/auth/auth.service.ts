// src/auth/auth.service.ts
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

// Service d'authentification pour gérer les tokens JWT
@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {} // Injection du service JWT

  // Génère un token JWT pour l'utilisateur donné
  generateJwt(user: any): string {
    return this.jwtService.sign(user);
  }
}
