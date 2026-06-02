import {
  // common
  Injectable,
} from '@nestjs/common';
import { CreateCountryDto } from './dto/create-country.dto';
import { UpdateCountryDto } from './dto/update-country.dto';
import { CountryRepository } from './infrastructure/persistence/country.repository';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { Country } from './domain/country';

@Injectable()
export class CountriesService {
  constructor(
    // Dependencies here
    private readonly countryRepository: CountryRepository,
  ) {}

  async create(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    createCountryDto: CreateCountryDto,
  ) {
    // Do not remove comment below.
    // <creating-property />

    return this.countryRepository.create({} as any);
  }

  findAllWithPagination({
    paginationOptions,
  }: {
    paginationOptions: IPaginationOptions;
  }) {
    return this.countryRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
    });
  }

  findById(id: Country['id']) {
    return this.countryRepository.findById(id);
  }

  findByIds(ids: Country['id'][]) {
    return this.countryRepository.findByIds(ids);
  }

  async update(
    id: Country['id'],
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    updateCountryDto: UpdateCountryDto,
  ) {
    // Do not remove comment below.
    // <updating-property />

    return this.countryRepository.update(id, {
      // Do not remove comment below.
      // <updating-property-payload />
    });
  }

  remove(id: Country['id']) {
    return this.countryRepository.remove(id);
  }
}
