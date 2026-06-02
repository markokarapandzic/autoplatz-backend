import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { EntityRelationalHelper } from '../../../../../utils/relational-entity-helper';
import { CarPostEntity } from '../../../../../car-posts/infrastructure/persistence/relational/entities/car-post.entity';
import { FileEntity } from '../../../../../files/infrastructure/persistence/relational/entities/file.entity';

@Index(['carPost', 'sortOrder'])
@Index(['carPost', 'isPrimary'])
@Entity({ name: 'car_post_images' })
export class CarPostImageEntity extends EntityRelationalHelper {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => CarPostEntity, { nullable: false, eager: false })
  carPost: CarPostEntity;

  @ManyToOne(() => FileEntity, { nullable: false, eager: true })
  file: FileEntity;

  @Column({ type: Boolean, default: false })
  isPrimary: boolean;

  @Column({ type: 'int', default: 0 })
  sortOrder: number;

  @CreateDateColumn()
  createdAt: Date;
}
