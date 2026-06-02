import {
  // common
  Injectable,
} from '@nestjs/common';
import { CreateCarOptionDto } from './dto/create-car-option.dto';
import { UpdateCarOptionDto } from './dto/update-car-option.dto';
import { CarOptionRepository } from './infrastructure/persistence/car-option.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { CarOption } from './domain/car-option';

@Injectable()
export class CarOptionsService {
  constructor(
    // Dependencies here
    private readonly carOptionRepository: CarOptionRepository,
  ) {}

  async create(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    createCarOptionDto: CreateCarOptionDto,
  ) {
    // Do not remove comment below.
    // <creating-property />

    return this.carOptionRepository.create({} as any);
  }

  findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }) {
    return this.carOptionRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
    });
  }

  findById(id: CarOption['id']) {
    return this.carOptionRepository.findById(id);
  }

  findByIds(ids: CarOption['id'][]) {
    return this.carOptionRepository.findByIds(ids);
  }

  async update(
    id: CarOption['id'],
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    updateCarOptionDto: UpdateCarOptionDto,
  ) {
    // Do not remove comment below.
    // <updating-property />

    return this.carOptionRepository.update(id, {
      // Do not remove comment below.
      // <updating-property-payload />
    });
  }

  remove(id: CarOption['id']) {
    return this.carOptionRepository.remove(id);
  }
}
