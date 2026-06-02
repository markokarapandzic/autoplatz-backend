import { Module } from '@nestjs/common';
import { EngineTypeRepository } from '../engine-type.repository';
import { EngineTypeRelationalRepository } from './repositories/engine-type.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EngineTypeEntity } from './entities/engine-type.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EngineTypeEntity])],
  providers: [
    {
      provide: EngineTypeRepository,
      useClass: EngineTypeRelationalRepository,
    },
  ],
  exports: [EngineTypeRepository],
})
export class RelationalEngineTypePersistenceModule {}
