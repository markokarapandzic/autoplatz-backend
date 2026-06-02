import {
  Controller,
  Get,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { CarPostOptionsService } from './car-post-options.service';
import { ApiOkResponse, ApiParam, ApiTags } from '@nestjs/swagger';
import { CarPostOption } from './domain/car-post-option';
import {
  InfinityPaginationResponse,
  InfinityPaginationResponseDto,
} from '../utils/dto/infinity-pagination-response.dto';
import { infinityPagination } from '../utils/infinity-pagination';
import { FindAllCarPostOptionsDto } from './dto/find-all-car-post-options.dto';
import { NullableType } from '../utils/types/nullable.type';

@ApiTags('Car Post Options')
@Controller({
  path: 'car-post-options',
  version: '1',
})
export class CarPostOptionsController {
  constructor(private readonly carPostOptionsService: CarPostOptionsService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ type: InfinityPaginationResponse(CarPostOption) })
  async findAll(
    @Query() query: FindAllCarPostOptionsDto,
  ): Promise<InfinityPaginationResponseDto<CarPostOption>> {
    const page = query?.page ?? 1;
    let limit = query?.limit ?? 50;
    if (limit > 50) limit = 50;

    return infinityPagination(
      await this.carPostOptionsService.findAllWithPagination({
        paginationOptions: { page, limit },
      }),
      { page, limit },
    );
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', type: Number, required: true })
  @ApiOkResponse({ type: CarPostOption })
  findById(@Param('id') id: string): Promise<NullableType<CarPostOption>> {
    return this.carPostOptionsService.findById(Number(id));
  }
}
