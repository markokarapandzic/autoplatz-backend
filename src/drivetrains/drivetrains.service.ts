import {
  // common
  Injectable,
} from '@nestjs/common';
import { CreateDrivetrainDto } from './dto/create-drivetrain.dto';
import { UpdateDrivetrainDto } from './dto/update-drivetrain.dto';
import { DrivetrainRepository } from './infrastructure/persistence/drivetrain.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { Drivetrain } from './domain/drivetrain';

@Injectable()
export class DrivetrainsService {
  constructor(
    // Dependencies here
    private readonly drivetrainRepository: DrivetrainRepository,
  ) {}

  async create(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    createDrivetrainDto: CreateDrivetrainDto,
  ) {
    // Do not remove comment below.
    // <creating-property />

    return this.drivetrainRepository.create({} as any);
  }

  findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }) {
    return this.drivetrainRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
    });
  }

  findById(id: Drivetrain['id']) {
    return this.drivetrainRepository.findById(id);
  }

  findByIds(ids: Drivetrain['id'][]) {
    return this.drivetrainRepository.findByIds(ids);
  }

  async update(
    id: Drivetrain['id'],
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    updateDrivetrainDto: UpdateDrivetrainDto,
  ) {
    // Do not remove comment below.
    // <updating-property />

    return this.drivetrainRepository.update(id, {
      // Do not remove comment below.
      // <updating-property-payload />
    });
  }

  remove(id: Drivetrain['id']) {
    return this.drivetrainRepository.remove(id);
  }
}
