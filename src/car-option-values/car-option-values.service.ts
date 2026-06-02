import {
  // common
  Injectable,
} from '@nestjs/common';
import { CreateCarOptionValueDto } from './dto/create-car-option-value.dto';
import { UpdateCarOptionValueDto } from './dto/update-car-option-value.dto';
import { CarOptionValueRepository } from './infrastructure/persistence/car-option-value.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { CarOptionValue } from './domain/car-option-value';

@Injectable()
export class CarOptionValuesService {
  constructor(
    // Dependencies here
    private readonly carOptionValueRepository: CarOptionValueRepository,
  ) {}

  async create(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    createCarOptionValueDto: CreateCarOptionValueDto,
  ) {
    // Do not remove comment below.
    // <creating-property />

    return this.carOptionValueRepository.create({} as any);
  }

  findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }) {
    return this.carOptionValueRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
    });
  }

  findById(id: CarOptionValue['id']) {
    return this.carOptionValueRepository.findById(id);
  }

  findByIds(ids: CarOptionValue['id'][]) {
    return this.carOptionValueRepository.findByIds(ids);
  }

  async update(
    id: CarOptionValue['id'],
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    updateCarOptionValueDto: UpdateCarOptionValueDto,
  ) {
    // Do not remove comment below.
    // <updating-property />

    return this.carOptionValueRepository.update(id, {
      // Do not remove comment below.
      // <updating-property-payload />
    });
  }

  remove(id: CarOptionValue['id']) {
    return this.carOptionValueRepository.remove(id);
  }
}
