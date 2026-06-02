import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ModelEntity } from '../../../../models/infrastructure/persistence/relational/entities/model.entity';
import { MakeEntity } from '../../../../makes/infrastructure/persistence/relational/entities/make.entity';
import { Repository } from 'typeorm';

const MODEL_DATA: Record<string, { name: string; isPopular: boolean }[]> = {
  Volkswagen: [
    { name: 'Golf', isPopular: true },
    { name: 'Passat', isPopular: true },
    { name: 'Tiguan', isPopular: true },
    { name: 'Polo', isPopular: false },
    { name: 'T-Roc', isPopular: false },
    { name: 'Touareg', isPopular: false },
    { name: 'Jetta', isPopular: false },
    { name: 'Caddy', isPopular: false },
  ],
  BMW: [
    { name: '3 Series', isPopular: true },
    { name: '5 Series', isPopular: true },
    { name: 'X5', isPopular: true },
    { name: 'X3', isPopular: false },
    { name: '1 Series', isPopular: false },
    { name: '7 Series', isPopular: false },
    { name: 'X1', isPopular: false },
    { name: 'M3', isPopular: false },
  ],
  'Mercedes-Benz': [
    { name: 'C-Class', isPopular: true },
    { name: 'E-Class', isPopular: true },
    { name: 'GLC', isPopular: true },
    { name: 'A-Class', isPopular: false },
    { name: 'S-Class', isPopular: false },
    { name: 'GLE', isPopular: false },
    { name: 'GLA', isPopular: false },
    { name: 'CLA', isPopular: false },
  ],
  Audi: [
    { name: 'A4', isPopular: true },
    { name: 'A6', isPopular: true },
    { name: 'Q5', isPopular: true },
    { name: 'A3', isPopular: false },
    { name: 'Q7', isPopular: false },
    { name: 'A5', isPopular: false },
    { name: 'Q3', isPopular: false },
    { name: 'A8', isPopular: false },
  ],
  Toyota: [
    { name: 'Corolla', isPopular: true },
    { name: 'Camry', isPopular: false },
    { name: 'RAV4', isPopular: true },
    { name: 'Yaris', isPopular: false },
    { name: 'Land Cruiser', isPopular: false },
    { name: 'C-HR', isPopular: false },
    { name: 'Prius', isPopular: false },
  ],
  Opel: [
    { name: 'Astra', isPopular: true },
    { name: 'Corsa', isPopular: true },
    { name: 'Insignia', isPopular: false },
    { name: 'Mokka', isPopular: false },
    { name: 'Zafira', isPopular: false },
    { name: 'Vectra', isPopular: false },
  ],
  Škoda: [
    { name: 'Octavia', isPopular: true },
    { name: 'Fabia', isPopular: true },
    { name: 'Superb', isPopular: false },
    { name: 'Karoq', isPopular: false },
    { name: 'Kodiaq', isPopular: false },
    { name: 'Rapid', isPopular: false },
  ],
  Renault: [
    { name: 'Clio', isPopular: true },
    { name: 'Megane', isPopular: true },
    { name: 'Kadjar', isPopular: false },
    { name: 'Duster', isPopular: false },
    { name: 'Captur', isPopular: false },
    { name: 'Laguna', isPopular: false },
  ],
  Ford: [
    { name: 'Focus', isPopular: true },
    { name: 'Fiesta', isPopular: true },
    { name: 'Mondeo', isPopular: false },
    { name: 'Kuga', isPopular: false },
    { name: 'Mustang', isPopular: false },
    { name: 'EcoSport', isPopular: false },
  ],
};

@Injectable()
export class ModelSeedService {
  constructor(
    @InjectRepository(ModelEntity)
    private repository: Repository<ModelEntity>,
    @InjectRepository(MakeEntity)
    private makeRepository: Repository<MakeEntity>,
  ) {}

  async run() {
    for (const [makeName, models] of Object.entries(MODEL_DATA)) {
      const make = await this.makeRepository.findOne({
        where: { name: makeName },
      });
      if (!make) continue;

      for (const modelData of models) {
        const existing = await this.repository.findOne({
          where: { name: modelData.name, make: { id: make.id } },
        });
        if (!existing) {
          await this.repository.save(
            this.repository.create({ ...modelData, make }),
          );
        }
      }
    }
  }
}
