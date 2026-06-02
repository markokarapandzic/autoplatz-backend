import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MakeEntity } from '../../../../makes/infrastructure/persistence/relational/entities/make.entity';
import { MakeSeedService } from './make-seed.service';

@Module({
  imports: [TypeOrmModule.forFeature([MakeEntity])],
  providers: [MakeSeedService],
  exports: [MakeSeedService],
})
export class MakeSeedModule {}
