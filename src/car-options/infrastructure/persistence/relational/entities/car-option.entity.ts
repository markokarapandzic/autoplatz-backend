import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';
import { EntityRelationalHelper } from '../../../../../utils/relational-entity-helper';

@Entity({ name: 'car_options' })
export class CarOptionEntity extends EntityRelationalHelper {
  @PrimaryGeneratedColumn()
  id: number;

  @Index({ unique: true })
  @Column()
  name: string;

  @Column()
  displayName: string;

  @Column({ type: String, nullable: true })
  category: string | null;

  @Column({ type: 'text', nullable: true })
  description: string | null;
}
