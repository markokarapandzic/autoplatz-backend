import { Module } from '@nestjs/common';
import { EmissionClassRepository } from '../emission-class.repository';
import { EmissionClassRelationalRepository } from './repositories/emission-class.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmissionClassEntity } from './entities/emission-class.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EmissionClassEntity])],
  providers: [
    {
      provide: EmissionClassRepository,
      useClass: EmissionClassRelationalRepository,
    },
  ],
  exports: [EmissionClassRepository],
})
export class RelationalEmissionClassPersistenceModule {}
