import {
  // common
  Injectable,
} from '@nestjs/common';
import { CreateCarTypeDto } from './dto/create-car-type.dto';
import { UpdateCarTypeDto } from './dto/update-car-type.dto';
import { CarTypeRepository } from './infrastructure/persistence/car-type.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { CarType } from './domain/car-type';

@Injectable()
export class CarTypesService {
  constructor(
    // Dependencies here
    private readonly carTypeRepository: CarTypeRepository,
  ) {}

  async create(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    createCarTypeDto: CreateCarTypeDto,
  ) {
    // Do not remove comment below.
    // <creating-property />

    return this.carTypeRepository.create({} as any);
  }

  findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }) {
    return this.carTypeRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
    });
  }

  findById(id: CarType['id']) {
    return this.carTypeRepository.findById(id);
  }

  findByIds(ids: CarType['id'][]) {
    return this.carTypeRepository.findByIds(ids);
  }

  async update(
    id: CarType['id'],
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    updateCarTypeDto: UpdateCarTypeDto,
  ) {
    // Do not remove comment below.
    // <updating-property />

    return this.carTypeRepository.update(id, {
      // Do not remove comment below.
      // <updating-property-payload />
    });
  }

  remove(id: CarType['id']) {
    return this.carTypeRepository.remove(id);
  }
}
