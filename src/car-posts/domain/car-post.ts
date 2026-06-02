import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { User } from '../../users/domain/user';
import { Model } from '../../models/domain/model';
import { EngineType } from '../../engine-types/domain/engine-type';
import { FuelType } from '../../fuel-types/domain/fuel-type';
import { Transmission } from '../../transmissions/domain/transmission';
import { Drivetrain } from '../../drivetrains/domain/drivetrain';
import { CarType } from '../../car-types/domain/car-type';
import { EmissionClass } from '../../emission-classes/domain/emission-class';
import { Country } from '../../countries/domain/country';
import { Region } from '../../regions/domain/region';
import { CarPostStatusEnum } from '../car-post-status.enum';
import { PromotionTierEnum } from '../promotion-tier.enum';

export class CarPost {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ type: () => User })
  user: User;

  @ApiProperty({ example: 'VW Golf 7 1.6 TDI' })
  title: string;

  @ApiProperty({ type: () => Model })
  model: Model;

  @ApiPropertyOptional({ type: () => EngineType })
  engineType: EngineType | null;

  @ApiProperty({ type: () => FuelType })
  fuelType: FuelType;

  @ApiProperty({ example: 2019 })
  year: number;

  @ApiPropertyOptional({ example: 'White' })
  color: string | null;

  @ApiProperty({ example: 120000 })
  mileage: number;

  @ApiProperty({ example: 12500 })
  price: number;

  @ApiPropertyOptional({ type: () => Transmission })
  transmission: Transmission | null;

  @ApiPropertyOptional({ type: () => Drivetrain })
  drivetrain: Drivetrain | null;

  @ApiPropertyOptional({ type: () => CarType })
  carType: CarType | null;

  @ApiPropertyOptional({ type: () => EmissionClass })
  emissionClass: EmissionClass | null;

  @ApiPropertyOptional()
  registrationValidUntil: Date | null;

  @ApiPropertyOptional({ type: () => Country })
  originCountry: Country | null;

  @ApiPropertyOptional({ example: 'Great condition, one owner.' })
  description: string | null;

  @ApiPropertyOptional({ example: 'S-Line' })
  markings: string | null;

  @ApiPropertyOptional({ type: () => Country })
  locationCountry: Country | null;

  @ApiPropertyOptional({ type: () => Region })
  locationRegion: Region | null;

  @ApiPropertyOptional({ example: 'Bulevar Oslobođenja 12' })
  locationAddress: string | null;

  @ApiProperty({ enum: CarPostStatusEnum, example: CarPostStatusEnum.draft })
  status: CarPostStatusEnum;

  @ApiProperty({ enum: PromotionTierEnum, example: PromotionTierEnum.regular })
  promotionTier: PromotionTierEnum;

  @ApiPropertyOptional()
  soldAt: Date | null;

  @ApiPropertyOptional({ example: 11000 })
  soldPrice: number | null;

  @ApiPropertyOptional()
  expiresAt: Date | null;

  @ApiPropertyOptional()
  publishedAt: Date | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiPropertyOptional()
  deletedAt: Date | null;
}
