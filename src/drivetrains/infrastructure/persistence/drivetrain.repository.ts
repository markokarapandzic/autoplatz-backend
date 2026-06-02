import { DeepPartial } from '../../../utils/types/deep-partial.type';
import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { Drivetrain } from '../../domain/drivetrain';

export abstract class DrivetrainRepository {
  abstract create(
    data: Omit<Drivetrain, 'id' | 'createdAt' | 'updatedAt'>,
  ): Promise<Drivetrain>;

  abstract findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }): Promise<Drivetrain[]>;

  abstract findById(id: Drivetrain['id']): Promise<NullableType<Drivetrain>>;

  abstract findByIds(ids: Drivetrain['id'][]): Promise<Drivetrain[]>;

  abstract update(
    id: Drivetrain['id'],
    payload: DeepPartial<Drivetrain>,
  ): Promise<Drivetrain | null>;

  abstract remove(id: Drivetrain['id']): Promise<void>;
}
