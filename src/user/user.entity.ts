import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  twitchId: string;

  @Column()
  username: string;

  @Column({ nullable: true })
  avatar: string;
}
