import {
  // common
  Injectable,
} from '@nestjs/common';
import { CreateEmissionClassDto } from './dto/create-emission-class.dto';
import { UpdateEmissionClassDto } from './dto/update-emission-class.dto';
import { EmissionClassRepository } from './infrastructure/persistence/emission-class.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { EmissionClass } from './domain/emission-class';

@Injectable()
export class EmissionClassesService {
  constructor(
    // Dependencies here
    private readonly emissionClassRepository: EmissionClassRepository,
  ) {}

  async create(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    createEmissionClassDto: CreateEmissionClassDto,
  ) {
    // Do not remove comment below.
    // <creating-property />

    return this.emissionClassRepository.create({} as any);
  }

  findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }) {
    return this.emissionClassRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
    });
  }

  findById(id: EmissionClass['id']) {
    return this.emissionClassRepository.findById(id);
  }

  findByIds(ids: EmissionClass['id'][]) {
    return this.emissionClassRepository.findByIds(ids);
  }

  async update(
    id: EmissionClass['id'],
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    updateEmissionClassDto: UpdateEmissionClassDto,
  ) {
    // Do not remove comment below.
    // <updating-property />

    return this.emissionClassRepository.update(id, {
      // Do not remove comment below.
      // <updating-property-payload />
    });
  }

  remove(id: EmissionClass['id']) {
    return this.emissionClassRepository.remove(id);
  }
}
