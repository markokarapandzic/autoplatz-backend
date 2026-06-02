import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CountryEntity } from '../../../../countries/infrastructure/persistence/relational/entities/country.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CountrySeedService {
  constructor(
    @InjectRepository(CountryEntity)
    private repository: Repository<CountryEntity>,
  ) {}

  async run() {
    const countries = [
      { name: 'Serbia', code: 'RS' },
      { name: 'Germany', code: 'DE' },
      { name: 'Italy', code: 'IT' },
      { name: 'France', code: 'FR' },
      { name: 'Japan', code: 'JP' },
      { name: 'United States', code: 'US' },
      { name: 'South Korea', code: 'KR' },
      { name: 'Czech Republic', code: 'CZ' },
      { name: 'Slovakia', code: 'SK' },
      { name: 'Croatia', code: 'HR' },
      { name: 'Bosnia and Herzegovina', code: 'BA' },
      { name: 'Slovenia', code: 'SI' },
      { name: 'Montenegro', code: 'ME' },
      { name: 'North Macedonia', code: 'MK' },
      { name: 'Austria', code: 'AT' },
      { name: 'Sweden', code: 'SE' },
      { name: 'Spain', code: 'ES' },
      { name: 'United Kingdom', code: 'GB' },
      { name: 'Netherlands', code: 'NL' },
      { name: 'Belgium', code: 'BE' },
      { name: 'Poland', code: 'PL' },
      { name: 'Hungary', code: 'HU' },
      { name: 'Romania', code: 'RO' },
      { name: 'Bulgaria', code: 'BG' },
      { name: 'Switzerland', code: 'CH' },
    ];

    for (const data of countries) {
      const existing = await this.repository.findOne({
        where: { code: data.code },
      });
      if (!existing) {
        await this.repository.save(this.repository.create(data));
      }
    }
  }
}
