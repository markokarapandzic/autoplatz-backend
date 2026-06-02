import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Query,
} from '@nestjs/common';
import { ApiOkResponse, ApiParam, ApiTags } from '@nestjs/swagger';
import { DrivetrainsService } from './drivetrains.service';
import { Drivetrain } from './domain/drivetrain';
import {
  InfinityPaginationResponse,
  InfinityPaginationResponseDto,
} from '../utils/dto/infinity-pagination-response.dto';
import { infinityPagination } from '../utils/infinity-pagination';
import { FindAllDrivetrainsDto } from './dto/find-all-drivetrains.dto';
import { NullableType } from '../utils/types/nullable.type';

@ApiTags('Drivetrains')
@Controller({ path: 'drivetrains', version: '1' })
export class DrivetrainsController {
  constructor(private readonly drivetrainsService: DrivetrainsService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ type: InfinityPaginationResponse(Drivetrain) })
  async findAll(
    @Query() query: FindAllDrivetrainsDto,
  ): Promise<InfinityPaginationResponseDto<Drivetrain>> {
    const page = query?.page ?? 1;
    let limit = query?.limit ?? 50;
    if (limit > 50) limit = 50;

    return infinityPagination(
      await this.drivetrainsService.findAllWithPagination({
        paginationOptions: { page, limit },
      }),
      { page, limit },
    );
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', type: Number, required: true })
  @ApiOkResponse({ type: Drivetrain })
  findById(@Param('id') id: string): Promise<NullableType<Drivetrain>> {
    return this.drivetrainsService.findById(Number(id));
  }
}
