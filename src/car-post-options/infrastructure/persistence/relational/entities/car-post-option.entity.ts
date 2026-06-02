import { Entity, Index, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { EntityRelationalHelper } from '../../../../../utils/relational-entity-helper';
import { CarPostEntity } from '../../../../../car-posts/infrastructure/persistence/relational/entities/car-post.entity';
import { CarOptionValueEntity } from '../../../../../car-option-values/infrastructure/persistence/relational/entities/car-option-value.entity';

@Index(['carPost', 'optionValue'], { unique: true })
@Entity({ name: 'car_post_options' })
export class CarPostOptionEntity extends EntityRelationalHelper {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => CarPostEntity, { nullable: false, eager: false })
  carPost: CarPostEntity;

  @ManyToOne(() => CarOptionValueEntity, { nullable: false, eager: true })
  optionValue: CarOptionValueEntity;
}
