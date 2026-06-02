import {
  // common
  Injectable,
} from '@nestjs/common';
import { CreateCarPostOptionDto } from './dto/create-car-post-option.dto';
import { UpdateCarPostOptionDto } from './dto/update-car-post-option.dto';
import { CarPostOptionRepository } from './infrastructure/persistence/car-post-option.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { CarPostOption } from './domain/car-post-option';

@Injectable()
export class CarPostOptionsService {
  constructor(
    // Dependencies here
    private readonly carPostOptionRepository: CarPostOptionRepository,
  ) {}

  async create(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    createCarPostOptionDto: CreateCarPostOptionDto,
  ) {
    // Do not remove comment below.
    // <creating-property />

    return this.carPostOptionRepository.create({} as any);
  }

  findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }) {
    return this.carPostOptionRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
    });
  }

  findById(id: CarPostOption['id']) {
    return this.carPostOptionRepository.findById(id);
  }

  findByIds(ids: CarPostOption['id'][]) {
    return this.carPostOptionRepository.findByIds(ids);
  }

  async update(
    id: CarPostOption['id'],
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    updateCarPostOptionDto: UpdateCarPostOptionDto,
  ) {
    // Do not remove comment below.
    // <updating-property />

    return this.carPostOptionRepository.update(id, {
      // Do not remove comment below.
      // <updating-property-payload />
    });
  }

  remove(id: CarPostOption['id']) {
    return this.carPostOptionRepository.remove(id);
  }
}
