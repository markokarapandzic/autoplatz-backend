import {
  Column,
  Entity,
  Index,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { EntityRelationalHelper } from '../../../../../utils/relational-entity-helper';
import { MakeEntity } from '../../../../../makes/infrastructure/persistence/relational/entities/make.entity';

@Index(['make', 'name'], { unique: true })
@Entity({ name: 'models' })
export class ModelEntity extends EntityRelationalHelper {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => MakeEntity, { nullable: false, eager: true })
  make: MakeEntity;

  @Column()
  name: string;

  @Column({ default: false })
  isPopular: boolean;
}
