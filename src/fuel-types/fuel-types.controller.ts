import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Query,
} from '@nestjs/common';
import { ApiOkResponse, ApiParam, ApiTags } from '@nestjs/swagger';
import { FuelTypesService } from './fuel-types.service';
import { FuelType } from './domain/fuel-type';
import {
  InfinityPaginationResponse,
  InfinityPaginationResponseDto,
} from '../utils/dto/infinity-pagination-response.dto';
import { infinityPagination } from '../utils/infinity-pagination';
import { FindAllFuelTypesDto } from './dto/find-all-fuel-types.dto';
import { NullableType } from '../utils/types/nullable.type';

@ApiTags('Fuel Types')
@Controller({ path: 'fuel-types', version: '1' })
export class FuelTypesController {
  constructor(private readonly fuelTypesService: FuelTypesService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ type: InfinityPaginationResponse(FuelType) })
  async findAll(
    @Query() query: FindAllFuelTypesDto,
  ): Promise<InfinityPaginationResponseDto<FuelType>> {
    const page = query?.page ?? 1;
    let limit = query?.limit ?? 50;
    if (limit > 50) limit = 50;

    return infinityPagination(
      await this.fuelTypesService.findAllWithPagination({
        paginationOptions: { page, limit },
      }),
      { page, limit },
    );
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', type: Number, required: true })
  @ApiOkResponse({ type: FuelType })
  findById(@Param('id') id: string): Promise<NullableType<FuelType>> {
    return this.fuelTypesService.findById(Number(id));
  }
}
