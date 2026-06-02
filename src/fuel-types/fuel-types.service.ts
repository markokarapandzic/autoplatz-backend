import {
  // common
  Injectable,
} from '@nestjs/common';
import { CreateFuelTypeDto } from './dto/create-fuel-type.dto';
import { UpdateFuelTypeDto } from './dto/update-fuel-type.dto';
import { FuelTypeRepository } from './infrastructure/persistence/fuel-type.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { FuelType } from './domain/fuel-type';

@Injectable()
export class FuelTypesService {
  constructor(
    // Dependencies here
    private readonly fuelTypeRepository: FuelTypeRepository,
  ) {}

  async create(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    createFuelTypeDto: CreateFuelTypeDto,
  ) {
    // Do not remove comment below.
    // <creating-property />

    return this.fuelTypeRepository.create({} as any);
  }

  findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }) {
    return this.fuelTypeRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
    });
  }

  findById(id: FuelType['id']) {
    return this.fuelTypeRepository.findById(id);
  }

  findByIds(ids: FuelType['id'][]) {
    return this.fuelTypeRepository.findByIds(ids);
  }

  async update(
    id: FuelType['id'],
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    updateFuelTypeDto: UpdateFuelTypeDto,
  ) {
    // Do not remove comment below.
    // <updating-property />

    return this.fuelTypeRepository.update(id, {
      // Do not remove comment below.
      // <updating-property-payload />
    });
  }

  remove(id: FuelType['id']) {
    return this.fuelTypeRepository.remove(id);
  }
}
