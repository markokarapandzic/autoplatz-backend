import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { EntityRelationalHelper } from '../../../../../utils/relational-entity-helper';
import { UserEntity } from '../../../../../users/infrastructure/persistence/relational/entities/user.entity';
import { ModelEntity } from '../../../../../models/infrastructure/persistence/relational/entities/model.entity';
import { EngineTypeEntity } from '../../../../../engine-types/infrastructure/persistence/relational/entities/engine-type.entity';
import { FuelTypeEntity } from '../../../../../fuel-types/infrastructure/persistence/relational/entities/fuel-type.entity';
import { TransmissionEntity } from '../../../../../transmissions/infrastructure/persistence/relational/entities/transmission.entity';
import { DrivetrainEntity } from '../../../../../drivetrains/infrastructure/persistence/relational/entities/drivetrain.entity';
import { CarTypeEntity } from '../../../../../car-types/infrastructure/persistence/relational/entities/car-type.entity';
import { EmissionClassEntity } from '../../../../../emission-classes/infrastructure/persistence/relational/entities/emission-class.entity';
import { CountryEntity } from '../../../../../countries/infrastructure/persistence/relational/entities/country.entity';
import { RegionEntity } from '../../../../../regions/infrastructure/persistence/relational/entities/region.entity';
import { CarPostStatusEnum } from '../../../../car-post-status.enum';
import { PromotionTierEnum } from '../../../../promotion-tier.enum';

@Index(['model', 'year', 'status'])
@Index(['status', 'publishedAt'])
@Index(['user'])
@Entity({ name: 'car_posts' })
export class CarPostEntity extends EntityRelationalHelper {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => UserEntity, { nullable: false, eager: true })
  user: UserEntity;

  @Column()
  title: string;

  @ManyToOne(() => ModelEntity, { nullable: false, eager: true })
  model: ModelEntity;

  @ManyToOne(() => EngineTypeEntity, { nullable: true, eager: true })
  engineType: EngineTypeEntity | null;

  @ManyToOne(() => FuelTypeEntity, { nullable: false, eager: true })
  fuelType: FuelTypeEntity;

  @Column({ type: 'int' })
  year: number;

  @Column({ type: String, nullable: true })
  color: string | null;

  @Column({ type: 'int' })
  mileage: number;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  price: number;

  @ManyToOne(() => TransmissionEntity, { nullable: true, eager: true })
  transmission: TransmissionEntity | null;

  @ManyToOne(() => DrivetrainEntity, { nullable: true, eager: true })
  drivetrain: DrivetrainEntity | null;

  @ManyToOne(() => CarTypeEntity, { nullable: true, eager: true })
  carType: CarTypeEntity | null;

  @ManyToOne(() => EmissionClassEntity, { nullable: true, eager: true })
  emissionClass: EmissionClassEntity | null;

  @Column({ nullable: true, type: 'date' })
  registrationValidUntil: Date | null;

  @ManyToOne(() => CountryEntity, { nullable: true, eager: true })
  originCountry: CountryEntity | null;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ type: 'text', nullable: true })
  markings: string | null;

  @ManyToOne(() => CountryEntity, { nullable: true, eager: true })
  locationCountry: CountryEntity | null;

  @ManyToOne(() => RegionEntity, { nullable: true, eager: true })
  locationRegion: RegionEntity | null;

  @Column({ type: String, nullable: true })
  locationAddress: string | null;

  @Column({
    type: 'enum',
    enum: CarPostStatusEnum,
    default: CarPostStatusEnum.draft,
  })
  status: CarPostStatusEnum;

  @Column({
    type: 'enum',
    enum: PromotionTierEnum,
    default: PromotionTierEnum.regular,
  })
  promotionTier: PromotionTierEnum;

  @Column({ nullable: true, type: 'timestamptz' })
  soldAt: Date | null;

  @Column({ nullable: true, type: 'decimal', precision: 12, scale: 2 })
  soldPrice: number | null;

  @Column({ nullable: true, type: 'timestamptz' })
  expiresAt: Date | null;

  @Column({ nullable: true, type: 'timestamptz' })
  publishedAt: Date | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
