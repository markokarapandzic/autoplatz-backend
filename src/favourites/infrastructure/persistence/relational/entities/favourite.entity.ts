import {
  CreateDateColumn,
  Entity,
  Index,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { EntityRelationalHelper } from '../../../../../utils/relational-entity-helper';
import { UserEntity } from '../../../../../users/infrastructure/persistence/relational/entities/user.entity';
import { CarPostEntity } from '../../../../../car-posts/infrastructure/persistence/relational/entities/car-post.entity';

@Index(['user', 'carPost'], { unique: true })
@Index(['user', 'createdAt'])
@Entity({ name: 'favourites' })
export class FavouriteEntity extends EntityRelationalHelper {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => UserEntity, { nullable: false, eager: false })
  user: UserEntity;

  @ManyToOne(() => CarPostEntity, { nullable: false, eager: true })
  carPost: CarPostEntity;

  @CreateDateColumn()
  createdAt: Date;
}
