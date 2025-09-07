import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from '../users/user.entity';
import { Store } from '../stores/store.entity';

@Entity()
export class Rating {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  score: number; // 1 to 5

  @ManyToOne(() => User, (user) => user.ratings, { eager: true })
  user: User;

  @ManyToOne(() => Store, (store) => store.ratings, { eager: true })
  store: Store;
}
