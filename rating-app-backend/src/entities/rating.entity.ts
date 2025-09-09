import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, Index, Unique } from 'typeorm';
import { User } from './user.entity';
import { Store } from './store.entity';

@Entity()
@Unique(['store', 'user'])
export class Rating {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @ManyToOne(() => Store, { nullable: false })
  store: Store;

  @ManyToOne(() => User, { nullable: false })
  user: User;

  @Column({ type: 'integer', nullable: false })
  rating: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;
}