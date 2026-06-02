import {
  Column,
  Entity,
  Index,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { EntityRelationalHelper } from '../../../../../utils/relational-entity-helper';
import { CountryEntity } from '../../../../../countries/infrastructure/persistence/relational/entities/country.entity';

@Index(['country', 'name'], { unique: true })
@Entity({ name: 'regions' })
export class RegionEntity extends EntityRelationalHelper {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => CountryEntity, { nullable: false, eager: true })
  country: CountryEntity;

  @Column()
  name: string;
}
