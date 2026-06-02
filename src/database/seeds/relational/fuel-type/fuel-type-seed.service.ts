import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FuelTypeEntity } from '../../../../fuel-types/infrastructure/persistence/relational/entities/fuel-type.entity';
import { Repository } from 'typeorm';

@Injectable()
export class FuelTypeSeedService {
  constructor(
    @InjectRepository(FuelTypeEntity)
    private repository: Repository<FuelTypeEntity>,
  ) {}

  async run() {
    const fuelTypes = ['Petrol', 'Diesel', 'Hybrid', 'Electric', 'LPG', 'CNG'];

    for (const name of fuelTypes) {
      const existing = await this.repository.findOne({ where: { name } });
      if (!existing) {
        await this.repository.save(this.repository.create({ name }));
      }
    }
  }
}
