import { NestFactory } from '@nestjs/core';
import { EngineTypeSeedService } from './engine-type/engine-type-seed.service';
import { ModelSeedService } from './model/model-seed.service';
import { RegionSeedService } from './region/region-seed.service';
import { EmissionClassSeedService } from './emission-class/emission-class-seed.service';
import { TransmissionSeedService } from './transmission/transmission-seed.service';
import { DrivetrainSeedService } from './drivetrain/drivetrain-seed.service';
import { CarTypeSeedService } from './car-type/car-type-seed.service';
import { FuelTypeSeedService } from './fuel-type/fuel-type-seed.service';
import { MakeSeedService } from './make/make-seed.service';
import { CountrySeedService } from './country/country-seed.service';
import { RoleSeedService } from './role/role-seed.service';
import { SeedModule } from './seed.module';
import { StatusSeedService } from './status/status-seed.service';
import { UserSeedService } from './user/user-seed.service';

const runSeed = async () => {
  const app = await NestFactory.create(SeedModule);

  // run
  await app.get(RoleSeedService).run();
  await app.get(StatusSeedService).run();
  await app.get(UserSeedService).run();

  await app.get(CountrySeedService).run();

  await app.get(MakeSeedService).run();

  await app.get(FuelTypeSeedService).run();

  await app.get(CarTypeSeedService).run();

  await app.get(DrivetrainSeedService).run();

  await app.get(TransmissionSeedService).run();

  await app.get(EmissionClassSeedService).run();

  await app.get(RegionSeedService).run();

  await app.get(ModelSeedService).run();

  await app.get(EngineTypeSeedService).run();

  await app.close();
};

void runSeed();
