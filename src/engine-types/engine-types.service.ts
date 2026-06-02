import {
  // common
  Injectable,
} from '@nestjs/common';
import { CreateEngineTypeDto } from './dto/create-engine-type.dto';
import { UpdateEngineTypeDto } from './dto/update-engine-type.dto';
import { EngineTypeRepository } from './infrastructure/persistence/engine-type.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { EngineType } from './domain/engine-type';

@Injectable()
export class EngineTypesService {
  constructor(
    // Dependencies here
    private readonly engineTypeRepository: EngineTypeRepository,
  ) {}

  async create(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    createEngineTypeDto: CreateEngineTypeDto,
  ) {
    // Do not remove comment below.
    // <creating-property />

    return this.engineTypeRepository.create({} as any);
  }

  findAllWithPagination({
    paginationOptions,
    modelId,
  }: {
    paginationOptions: IPaginationOptions;
    modelId?: number;
  }) {
    return this.engineTypeRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
      modelId,
    });
  }

  findById(id: EngineType['id']) {
    return this.engineTypeRepository.findById(id);
  }

  findByIds(ids: EngineType['id'][]) {
    return this.engineTypeRepository.findByIds(ids);
  }

  async update(
    id: EngineType['id'],
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    updateEngineTypeDto: UpdateEngineTypeDto,
  ) {
    // Do not remove comment below.
    // <updating-property />

    return this.engineTypeRepository.update(id, {
      // Do not remove comment below.
      // <updating-property-payload />
    });
  }

  remove(id: EngineType['id']) {
    return this.engineTypeRepository.remove(id);
  }
}
