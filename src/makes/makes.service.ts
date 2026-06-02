import {
  // common
  Injectable,
} from '@nestjs/common';
import { CreateMakeDto } from './dto/create-make.dto';
import { UpdateMakeDto } from './dto/update-make.dto';
import { MakeRepository } from './infrastructure/persistence/make.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { Make } from './domain/make';

@Injectable()
export class MakesService {
  constructor(
    // Dependencies here
    private readonly makeRepository: MakeRepository,
  ) {}

  async create(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    createMakeDto: CreateMakeDto,
  ) {
    // Do not remove comment below.
    // <creating-property />

    return this.makeRepository.create({} as any);
  }

  findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }) {
    return this.makeRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
    });
  }

  findById(id: Make['id']) {
    return this.makeRepository.findById(id);
  }

  findByIds(ids: Make['id'][]) {
    return this.makeRepository.findByIds(ids);
  }

  async update(
    id: Make['id'],
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    updateMakeDto: UpdateMakeDto,
  ) {
    // Do not remove comment below.
    // <updating-property />

    return this.makeRepository.update(id, {
      // Do not remove comment below.
      // <updating-property-payload />
    });
  }

  remove(id: Make['id']) {
    return this.makeRepository.remove(id);
  }
}
