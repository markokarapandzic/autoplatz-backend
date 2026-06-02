import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Query,
} from '@nestjs/common';
import { ApiOkResponse, ApiParam, ApiTags } from '@nestjs/swagger';
import { CarTypesService } from './car-types.service';
import { CarType } from './domain/car-type';
import {
  InfinityPaginationResponse,
  InfinityPaginationResponseDto,
} from '../utils/dto/infinity-pagination-response.dto';
import { infinityPagination } from '../utils/infinity-pagination';
import { FindAllCarTypesDto } from './dto/find-all-car-types.dto';
import { NullableType } from '../utils/types/nullable.type';

@ApiTags('Car Types')
@Controller({ path: 'car-types', version: '1' })
export class CarTypesController {
  constructor(private readonly carTypesService: CarTypesService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ type: InfinityPaginationResponse(CarType) })
  async findAll(
    @Query() query: FindAllCarTypesDto,
  ): Promise<InfinityPaginationResponseDto<CarType>> {
    const page = query?.page ?? 1;
    let limit = query?.limit ?? 50;
    if (limit > 50) limit = 50;

    return infinityPagination(
      await this.carTypesService.findAllWithPagination({
        paginationOptions: { page, limit },
      }),
      { page, limit },
    );
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', type: Number, required: true })
  @ApiOkResponse({ type: CarType })
  findById(@Param('id') id: string): Promise<NullableType<CarType>> {
    return this.carTypesService.findById(Number(id));
  }
}
