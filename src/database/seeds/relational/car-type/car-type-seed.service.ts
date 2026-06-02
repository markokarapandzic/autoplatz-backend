import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CarTypeEntity } from '../../../../car-types/infrastructure/persistence/relational/entities/car-type.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CarTypeSeedService {
  constructor(
    @InjectRepository(CarTypeEntity)
    private repository: Repository<CarTypeEntity>,
  ) {}

  async run() {
    const carTypes = ['Sedan', 'SUV', 'Hatchback', 'Coupe', 'Wagon'];

    for (const name of carTypes) {
      const existing = await this.repository.findOne({ where: { name } });
      if (!existing) {
        await this.repository.save(this.repository.create({ name }));
      }
    }
  }
}
