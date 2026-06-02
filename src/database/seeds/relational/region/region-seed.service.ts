import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { RegionEntity } from '../../../../regions/infrastructure/persistence/relational/entities/region.entity';
import { CountryEntity } from '../../../../countries/infrastructure/persistence/relational/entities/country.entity';
import { Repository } from 'typeorm';

@Injectable()
export class RegionSeedService {
  constructor(
    @InjectRepository(RegionEntity)
    private repository: Repository<RegionEntity>,
    @InjectRepository(CountryEntity)
    private countryRepository: Repository<CountryEntity>,
  ) {}

  async run() {
    const serbia = await this.countryRepository.findOne({
      where: { code: 'RS' },
    });
    if (!serbia) return;

    const regions = [
      'Belgrade',
      'Novi Sad',
      'Niš',
      'Kragujevac',
      'Subotica',
      'Zrenjanin',
      'Pančevo',
      'Čačak',
      'Novi Pazar',
      'Kraljevo',
      'Leskovac',
      'Smederevo',
      'Valjevo',
      'Vranje',
      'Šabac',
      'Užice',
      'Požarevac',
      'Zaječar',
      'Sombor',
      'Kikinda',
    ];

    for (const name of regions) {
      const existing = await this.repository.findOne({
        where: { name, country: { id: serbia.id } },
      });
      if (!existing) {
        await this.repository.save(
          this.repository.create({ name, country: serbia }),
        );
      }
    }
  }
}
