import { Module } from '@nestjs/common';
import { ModelRepository } from '../model.repository';
import { ModelRelationalRepository } from './repositories/model.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ModelEntity } from './entities/model.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ModelEntity])],
  providers: [
    {
      provide: ModelRepository,
      useClass: ModelRelationalRepository,
    },
  ],
  exports: [ModelRepository],
})
export class RelationalModelPersistenceModule {}
