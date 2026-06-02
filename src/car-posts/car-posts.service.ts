import { Injectable } from '@nestjs/common';
import { CreateCarPostDto } from './dto/create-car-post.dto';
import { UpdateCarPostDto } from './dto/update-car-post.dto';
import {
  CarPostRepository,
  CarPostFilters,
} from './infrastructure/persistence/car-post.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { CarPost } from './domain/car-post';
import { CarPostStatusEnum } from './car-post-status.enum';
import { PromotionTierEnum } from './promotion-tier.enum';
import { User } from '../users/domain/user';
import { Model } from '../models/domain/model';
import { EngineType } from '../engine-types/domain/engine-type';
import { FuelType } from '../fuel-types/domain/fuel-type';
import { Transmission } from '../transmissions/domain/transmission';
import { Drivetrain } from '../drivetrains/domain/drivetrain';
import { CarType } from '../car-types/domain/car-type';
import { EmissionClass } from '../emission-classes/domain/emission-class';
import { Country } from '../countries/domain/country';
import { Region } from '../regions/domain/region';

@Injectable()
export class CarPostsService {
  constructor(private readonly carPostRepository: CarPostRepository) {}

  async create(dto: CreateCarPostDto, userId: number): Promise<CarPost> {
    const user = new User();
    user.id = userId;

    const model = new Model();
    model.id = dto.modelId;

    const fuelType = new FuelType();
    fuelType.id = dto.fuelTypeId;

    const engineType = dto.engineTypeId
      ? Object.assign(new EngineType(), { id: dto.engineTypeId })
      : null;
    const transmission = dto.transmissionId
      ? Object.assign(new Transmission(), { id: dto.transmissionId })
      : null;
    const drivetrain = dto.drivetrainId
      ? Object.assign(new Drivetrain(), { id: dto.drivetrainId })
      : null;
    const carType = dto.carTypeId
      ? Object.assign(new CarType(), { id: dto.carTypeId })
      : null;
    const emissionClass = dto.emissionClassId
      ? Object.assign(new EmissionClass(), { id: dto.emissionClassId })
      : null;
    const originCountry = dto.originCountryId
      ? Object.assign(new Country(), { id: dto.originCountryId })
      : null;
    const locationCountry = dto.locationCountryId
      ? Object.assign(new Country(), { id: dto.locationCountryId })
      : null;
    const locationRegion = dto.locationRegionId
      ? Object.assign(new Region(), { id: dto.locationRegionId })
      : null;

    return this.carPostRepository.create({
      user,
      title: dto.title,
      model,
      engineType,
      fuelType,
      year: dto.year,
      color: dto.color ?? null,
      mileage: dto.mileage,
      price: dto.price,
      transmission,
      drivetrain,
      carType,
      emissionClass,
      registrationValidUntil: dto.registrationValidUntil
        ? new Date(dto.registrationValidUntil)
        : null,
      originCountry,
      description: dto.description ?? null,
      markings: dto.markings ?? null,
      locationCountry,
      locationRegion,
      locationAddress: dto.locationAddress ?? null,
      status: CarPostStatusEnum.draft,
      promotionTier: PromotionTierEnum.regular,
      soldAt: null,
      soldPrice: null,
      expiresAt: null,
      publishedAt: null,
      deletedAt: null,
    } as Omit<CarPost, 'id' | 'createdAt' | 'updatedAt'>);
  }

  findAllWithPagination({
    paginationOptions,
    filters,
  }: {
    paginationOptions: IPaginationOptions;
    filters?: CarPostFilters;
  }) {
    return this.carPostRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
      filters,
    });
  }

  findById(id: CarPost['id']) {
    return this.carPostRepository.findById(id);
  }

  findByIds(ids: CarPost['id'][]) {
    return this.carPostRepository.findByIds(ids);
  }

  async update(
    id: CarPost['id'],
    dto: UpdateCarPostDto,
  ): Promise<CarPost | null> {
    const payload: Partial<CarPost> = {};

    if (dto.title !== undefined) payload.title = dto.title;
    if (dto.year !== undefined) payload.year = dto.year;
    if (dto.color !== undefined) payload.color = dto.color ?? null;
    if (dto.mileage !== undefined) payload.mileage = dto.mileage;
    if (dto.price !== undefined) payload.price = dto.price;
    if (dto.description !== undefined)
      payload.description = dto.description ?? null;
    if (dto.markings !== undefined) payload.markings = dto.markings ?? null;
    if (dto.locationAddress !== undefined)
      payload.locationAddress = dto.locationAddress ?? null;
    if (dto.registrationValidUntil !== undefined) {
      payload.registrationValidUntil = dto.registrationValidUntil
        ? new Date(dto.registrationValidUntil)
        : null;
    }

    if (dto.modelId !== undefined)
      payload.model = Object.assign(new Model(), { id: dto.modelId });
    if (dto.engineTypeId !== undefined)
      payload.engineType = dto.engineTypeId
        ? Object.assign(new EngineType(), { id: dto.engineTypeId })
        : null;
    if (dto.fuelTypeId !== undefined)
      payload.fuelType = Object.assign(new FuelType(), { id: dto.fuelTypeId });
    if (dto.transmissionId !== undefined)
      payload.transmission = dto.transmissionId
        ? Object.assign(new Transmission(), { id: dto.transmissionId })
        : null;
    if (dto.drivetrainId !== undefined)
      payload.drivetrain = dto.drivetrainId
        ? Object.assign(new Drivetrain(), { id: dto.drivetrainId })
        : null;
    if (dto.carTypeId !== undefined)
      payload.carType = dto.carTypeId
        ? Object.assign(new CarType(), { id: dto.carTypeId })
        : null;
    if (dto.emissionClassId !== undefined)
      payload.emissionClass = dto.emissionClassId
        ? Object.assign(new EmissionClass(), { id: dto.emissionClassId })
        : null;
    if (dto.originCountryId !== undefined)
      payload.originCountry = dto.originCountryId
        ? Object.assign(new Country(), { id: dto.originCountryId })
        : null;
    if (dto.locationCountryId !== undefined)
      payload.locationCountry = dto.locationCountryId
        ? Object.assign(new Country(), { id: dto.locationCountryId })
        : null;
    if (dto.locationRegionId !== undefined)
      payload.locationRegion = dto.locationRegionId
        ? Object.assign(new Region(), { id: dto.locationRegionId })
        : null;

    return this.carPostRepository.update(id, payload);
  }

  publish(id: CarPost['id']): Promise<CarPost | null> {
    return this.carPostRepository.update(id, {
      status: CarPostStatusEnum.active,
      publishedAt: new Date(),
    });
  }

  remove(id: CarPost['id']): Promise<void> {
    return this.carPostRepository.remove(id);
  }
}
