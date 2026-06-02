import {
  Controller,
  Get,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { CarOptionValuesService } from './car-option-values.service';
import { ApiOkResponse, ApiParam, ApiTags } from '@nestjs/swagger';
import { CarOptionValue } from './domain/car-option-value';
import {
  InfinityPaginationResponse,
  InfinityPaginationResponseDto,
} from '../utils/dto/infinity-pagination-response.dto';
import { infinityPagination } from '../utils/infinity-pagination';
import { FindAllCarOptionValuesDto } from './dto/find-all-car-option-values.dto';
import { NullableType } from '../utils/types/nullable.type';

@ApiTags('Car Option Values')
@Controller({
  path: 'car-option-values',
  version: '1',
})
export class CarOptionValuesController {
  constructor(
    private readonly carOptionValuesService: CarOptionValuesService,
  ) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ type: InfinityPaginationResponse(CarOptionValue) })
  async findAll(
    @Query() query: FindAllCarOptionValuesDto,
  ): Promise<InfinityPaginationResponseDto<CarOptionValue>> {
    const page = query?.page ?? 1;
    let limit = query?.limit ?? 50;
    if (limit > 50) limit = 50;

    return infinityPagination(
      await this.carOptionValuesService.findAllWithPagination({
        paginationOptions: { page, limit },
      }),
      { page, limit },
    );
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', type: Number, required: true })
  @ApiOkResponse({ type: CarOptionValue })
  findById(@Param('id') id: string): Promise<NullableType<CarOptionValue>> {
    return this.carOptionValuesService.findById(Number(id));
  }
}
