import {
  Column,
  Entity,
  Index,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { EntityRelationalHelper } from '../../../../../utils/relational-entity-helper';
import { CarOptionEntity } from '../../../../../car-options/infrastructure/persistence/relational/entities/car-option.entity';

@Index(['option', 'value'], { unique: true })
@Entity({ name: 'car_option_values' })
export class CarOptionValueEntity extends EntityRelationalHelper {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => CarOptionEntity, { nullable: false, eager: true })
  option: CarOptionEntity;

  @Column()
  value: string;

  @Column()
  displayName: string;
}
