import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MakeEntity } from '../../../../makes/infrastructure/persistence/relational/entities/make.entity';
import { Repository } from 'typeorm';

@Injectable()
export class MakeSeedService {
  constructor(
    @InjectRepository(MakeEntity)
    private repository: Repository<MakeEntity>,
  ) {}

  async run() {
    const makes = [
      { name: 'Volkswagen', isPopular: true },
      { name: 'BMW', isPopular: true },
      { name: 'Mercedes-Benz', isPopular: true },
      { name: 'Audi', isPopular: true },
      { name: 'Toyota', isPopular: true },
      { name: 'Opel', isPopular: true },
      { name: 'Škoda', isPopular: true },
      { name: 'Renault', isPopular: true },
      { name: 'Ford', isPopular: true },
      { name: 'Peugeot', isPopular: false },
      { name: 'Citroën', isPopular: false },
      { name: 'Fiat', isPopular: false },
      { name: 'Seat', isPopular: false },
      { name: 'Hyundai', isPopular: false },
      { name: 'Kia', isPopular: false },
      { name: 'Honda', isPopular: false },
      { name: 'Nissan', isPopular: false },
      { name: 'Mazda', isPopular: false },
      { name: 'Volvo', isPopular: false },
      { name: 'Dacia', isPopular: false },
      { name: 'Alfa Romeo', isPopular: false },
      { name: 'Mitsubishi', isPopular: false },
      { name: 'Suzuki', isPopular: false },
      { name: 'Land Rover', isPopular: false },
      { name: 'Jeep', isPopular: false },
      { name: 'Porsche', isPopular: false },
      { name: 'Subaru', isPopular: false },
      { name: 'Lexus', isPopular: false },
      { name: 'Tesla', isPopular: false },
    ];

    for (const data of makes) {
      const existing = await this.repository.findOne({
        where: { name: data.name },
      });
      if (!existing) {
        await this.repository.save(this.repository.create(data));
      }
    }
  }
}
