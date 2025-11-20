// src/user/user.service.ts
import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UserService {
  constructor(
    //Injection du repository User pour accéder à la base de données
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  /**
   * Rechercher un utilisateur par son identifiant Twitch
   * @param twitchId identifiant Twitch de l'utilisateur
   * @returns l'utilisateur trouvé ou null
   */
  async findByTwitchId(twitchId: string): Promise<User | null> {
    try {
      const user = await this.userRepository.findOne({ where: { twitchId } });
      Logger.log('Utilisateur trouvé par Twitch ID dans la base de données:', user);
      return user;
    } catch (error) {
      Logger.error('Erreur lors de la recherche de l\'utilisateur par Twitch ID:', error);
      throw error;
    }
  }

  /**
   * Créer un nouvel utilisateur
   * @param data données pour créer l'utilisateur
   * @returns l'utilisateur créé
   */
  async create(data: Partial<User>): Promise<User> {
    try {
      const user = this.userRepository.create(data);
      Logger.log('Utilisateur crée:', user);
      return this.userRepository.save(user);
    } catch (error) {
      Logger.error('Erreur lors de la création de l\'utilisateur:', error);
      throw error;
    }
  }
  /**
   * Modifier un utilisateur existant
   * @param id idTwitch de l'utilisateur
   * @param data données pour modifier l'utilisateur
   * @returns l'utilisateur modifié
   */
  async update(id: number, data: Partial<User>): Promise<User> {
    try {
      Logger.log(`Mise à jour de l'utilisateur avec l'id ${id}:`, data);
      await this.userRepository.update(id, data);
    } catch (error) {
      Logger.error(`Erreur lors de la mise à jour de l'utilisateur avec l'id ${id}:`, error);
      throw error;
    }
    const user = await this.userRepository.findOne({ where: { id } });
    if (user) {
      return user;
    } else {
      Logger.error(`Utilisateur avec l'id ${id} non trouvé pour la mise à jour.`);
      throw new Error(`Utilisateur avec l'id ${id} non trouvé pour la mise à jour.`);
    }
  }
}
