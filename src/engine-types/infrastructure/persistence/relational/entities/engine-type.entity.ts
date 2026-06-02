import {
  Column,
  Entity,
  Index,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { EntityRelationalHelper } from '../../../../../utils/relational-entity-helper';
import { ModelEntity } from '../../../../../models/infrastructure/persistence/relational/entities/model.entity';
import { FuelTypeEntity } from '../../../../../fuel-types/infrastructure/persistence/relational/entities/fuel-type.entity';

@Index(['model', 'name'], { unique: true })
@Entity({ name: 'engine_types' })
export class EngineTypeEntity extends EntityRelationalHelper {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => ModelEntity, { nullable: false, eager: true })
  model: ModelEntity;

  @ManyToOne(() => FuelTypeEntity, { nullable: false, eager: true })
  fuelType: FuelTypeEntity;

  @Column()
  name: string;

  @Column({ nullable: true, type: 'int' })
  engineCc: number | null;

  @Column({ type: 'int' })
  horsePower: number;
}
