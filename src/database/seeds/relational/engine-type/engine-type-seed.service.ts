import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EngineTypeEntity } from '../../../../engine-types/infrastructure/persistence/relational/entities/engine-type.entity';
import { ModelEntity } from '../../../../models/infrastructure/persistence/relational/entities/model.entity';
import { FuelTypeEntity } from '../../../../fuel-types/infrastructure/persistence/relational/entities/fuel-type.entity';
import { Repository } from 'typeorm';

type EngineTypeSeed = {
  makeName: string;
  modelName: string;
  fuelName: string;
  name: string;
  engineCc: number | null;
  horsePower: number;
};

const ENGINE_DATA: EngineTypeSeed[] = [
  {
    makeName: 'Volkswagen',
    modelName: 'Golf',
    fuelName: 'Petrol',
    name: '1.2 TSI',
    engineCc: 1197,
    horsePower: 105,
  },
  {
    makeName: 'Volkswagen',
    modelName: 'Golf',
    fuelName: 'Petrol',
    name: '1.4 TSI',
    engineCc: 1395,
    horsePower: 125,
  },
  {
    makeName: 'Volkswagen',
    modelName: 'Golf',
    fuelName: 'Diesel',
    name: '1.6 TDI',
    engineCc: 1598,
    horsePower: 105,
  },
  {
    makeName: 'Volkswagen',
    modelName: 'Golf',
    fuelName: 'Diesel',
    name: '2.0 TDI',
    engineCc: 1968,
    horsePower: 150,
  },
  {
    makeName: 'Volkswagen',
    modelName: 'Passat',
    fuelName: 'Diesel',
    name: '2.0 TDI',
    engineCc: 1968,
    horsePower: 150,
  },
  {
    makeName: 'Volkswagen',
    modelName: 'Passat',
    fuelName: 'Petrol',
    name: '1.8 TSI',
    engineCc: 1798,
    horsePower: 160,
  },
  {
    makeName: 'BMW',
    modelName: '3 Series',
    fuelName: 'Petrol',
    name: '320i',
    engineCc: 1998,
    horsePower: 184,
  },
  {
    makeName: 'BMW',
    modelName: '3 Series',
    fuelName: 'Diesel',
    name: '320d',
    engineCc: 1995,
    horsePower: 190,
  },
  {
    makeName: 'BMW',
    modelName: '5 Series',
    fuelName: 'Diesel',
    name: '520d',
    engineCc: 1995,
    horsePower: 190,
  },
  {
    makeName: 'Mercedes-Benz',
    modelName: 'C-Class',
    fuelName: 'Petrol',
    name: 'C200',
    engineCc: 1991,
    horsePower: 184,
  },
  {
    makeName: 'Mercedes-Benz',
    modelName: 'C-Class',
    fuelName: 'Diesel',
    name: 'C220d',
    engineCc: 1950,
    horsePower: 194,
  },
  {
    makeName: 'Audi',
    modelName: 'A4',
    fuelName: 'Diesel',
    name: '2.0 TDI',
    engineCc: 1968,
    horsePower: 150,
  },
  {
    makeName: 'Audi',
    modelName: 'A4',
    fuelName: 'Petrol',
    name: '2.0 TFSI',
    engineCc: 1984,
    horsePower: 190,
  },
  {
    makeName: 'Škoda',
    modelName: 'Octavia',
    fuelName: 'Diesel',
    name: '2.0 TDI',
    engineCc: 1968,
    horsePower: 150,
  },
  {
    makeName: 'Škoda',
    modelName: 'Octavia',
    fuelName: 'Petrol',
    name: '1.4 TSI',
    engineCc: 1395,
    horsePower: 150,
  },
];

@Injectable()
export class EngineTypeSeedService {
  constructor(
    @InjectRepository(EngineTypeEntity)
    private repository: Repository<EngineTypeEntity>,
    @InjectRepository(ModelEntity)
    private modelRepository: Repository<ModelEntity>,
    @InjectRepository(FuelTypeEntity)
    private fuelTypeRepository: Repository<FuelTypeEntity>,
  ) {}

  async run() {
    for (const data of ENGINE_DATA) {
      const model = await this.modelRepository.findOne({
        where: { name: data.modelName, make: { name: data.makeName } },
        relations: ['make'],
      });
      if (!model) continue;

      const fuelType = await this.fuelTypeRepository.findOne({
        where: { name: data.fuelName },
      });
      if (!fuelType) continue;

      const existing = await this.repository.findOne({
        where: { name: data.name, model: { id: model.id } },
      });
      if (!existing) {
        await this.repository.save(
          this.repository.create({
            name: data.name,
            engineCc: data.engineCc,
            horsePower: data.horsePower,
            model,
            fuelType,
          }),
        );
      }
    }
  }
}
