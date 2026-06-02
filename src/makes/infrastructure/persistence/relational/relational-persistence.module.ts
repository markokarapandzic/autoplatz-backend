import { Module } from '@nestjs/common';
import { MakeRepository } from '../make.repository';
import { MakeRelationalRepository } from './repositories/make.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MakeEntity } from './entities/make.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MakeEntity])],
  providers: [
    {
      provide: MakeRepository,
      useClass: MakeRelationalRepository,
    },
  ],
  exports: [MakeRepository],
})
export class RelationalMakePersistenceModule {}
