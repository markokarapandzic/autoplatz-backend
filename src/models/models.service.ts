import {
  // common
  Injectable,
} from '@nestjs/common';
import { CreateModelDto } from './dto/create-model.dto';
import { UpdateModelDto } from './dto/update-model.dto';
import { ModelRepository } from './infrastructure/persistence/model.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { Model } from './domain/model';

@Injectable()
export class ModelsService {
  constructor(
    // Dependencies here
    private readonly modelRepository: ModelRepository,
  ) {}

  async create(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    createModelDto: CreateModelDto,
  ) {
    // Do not remove comment below.
    // <creating-property />

    return this.modelRepository.create({} as any);
  }

  findAllWithPagination({
    paginationOptions,
    makeId,
  }: {
    paginationOptions: IPaginationOptions;
    makeId?: number;
  }) {
    return this.modelRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
      makeId,
    });
  }

  findById(id: Model['id']) {
    return this.modelRepository.findById(id);
  }

  findByIds(ids: Model['id'][]) {
    return this.modelRepository.findByIds(ids);
  }

  async update(
    id: Model['id'],
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    updateModelDto: UpdateModelDto,
  ) {
    // Do not remove comment below.
    // <updating-property />

    return this.modelRepository.update(id, {
      // Do not remove comment below.
      // <updating-property-payload />
    });
  }

  remove(id: Model['id']) {
    return this.modelRepository.remove(id);
  }
}
