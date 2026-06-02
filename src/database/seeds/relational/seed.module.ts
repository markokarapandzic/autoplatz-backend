import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { DataSource, DataSourceOptions } from 'typeorm';
import { TypeOrmConfigService } from '../../typeorm-config.service';
import { RoleSeedModule } from './role/role-seed.module';
import { StatusSeedModule } from './status/status-seed.module';
import { UserSeedModule } from './user/user-seed.module';
import databaseConfig from '../../config/database.config';
import appConfig from '../../../config/app.config';

import { CountrySeedModule } from './country/country-seed.module';

import { MakeSeedModule } from './make/make-seed.module';

import { FuelTypeSeedModule } from './fuel-type/fuel-type-seed.module';

import { CarTypeSeedModule } from './car-type/car-type-seed.module';

import { DrivetrainSeedModule } from './drivetrain/drivetrain-seed.module';

import { TransmissionSeedModule } from './transmission/transmission-seed.module';

import { EmissionClassSeedModule } from './emission-class/emission-class-seed.module';

import { RegionSeedModule } from './region/region-seed.module';

import { ModelSeedModule } from './model/model-seed.module';

import { EngineTypeSeedModule } from './engine-type/engine-type-seed.module';

@Module({
  imports: [
    EngineTypeSeedModule,
    ModelSeedModule,
    RegionSeedModule,
    EmissionClassSeedModule,
    TransmissionSeedModule,
    DrivetrainSeedModule,
    CarTypeSeedModule,
    FuelTypeSeedModule,
    MakeSeedModule,
    CountrySeedModule,
    RoleSeedModule,
    StatusSeedModule,
    UserSeedModule,
    ConfigModule.forRoot({
      isGlobal: true,
      load: [databaseConfig, appConfig],
      envFilePath: ['.env'],
    }),
    TypeOrmModule.forRootAsync({
      useClass: TypeOrmConfigService,
      dataSourceFactory: async (options: DataSourceOptions) => {
        return new DataSource(options).initialize();
      },
    }),
  ],
})
export class SeedModule {}
