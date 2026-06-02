import {
  // common
  Injectable,
} from '@nestjs/common';
import { CreateTransmissionDto } from './dto/create-transmission.dto';
import { UpdateTransmissionDto } from './dto/update-transmission.dto';
import { TransmissionRepository } from './infrastructure/persistence/transmission.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { Transmission } from './domain/transmission';

@Injectable()
export class TransmissionsService {
  constructor(
    // Dependencies here
    private readonly transmissionRepository: TransmissionRepository,
  ) {}

  async create(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    createTransmissionDto: CreateTransmissionDto,
  ) {
    // Do not remove comment below.
    // <creating-property />

    return this.transmissionRepository.create({} as any);
  }

  findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }) {
    return this.transmissionRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
    });
  }

  findById(id: Transmission['id']) {
    return this.transmissionRepository.findById(id);
  }

  findByIds(ids: Transmission['id'][]) {
    return this.transmissionRepository.findByIds(ids);
  }

  async update(
    id: Transmission['id'],
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    updateTransmissionDto: UpdateTransmissionDto,
  ) {
    // Do not remove comment below.
    // <updating-property />

    return this.transmissionRepository.update(id, {
      // Do not remove comment below.
      // <updating-property-payload />
    });
  }

  remove(id: Transmission['id']) {
    return this.transmissionRepository.remove(id);
  }
}
