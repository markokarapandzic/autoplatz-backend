import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Query,
} from '@nestjs/common';
import { ApiOkResponse, ApiParam, ApiTags } from '@nestjs/swagger';
import { CarOptionsService } from './car-options.service';
import { CarOption } from './domain/car-option';
import {
  InfinityPaginationResponse,
  InfinityPaginationResponseDto,
} from '../utils/dto/infinity-pagination-response.dto';
import { infinityPagination } from '../utils/infinity-pagination';
import { FindAllCarOptionsDto } from './dto/find-all-car-options.dto';
import { NullableType } from '../utils/types/nullable.type';

@ApiTags('Car Options')
@Controller({ path: 'car-options', version: '1' })
export class CarOptionsController {
  constructor(private readonly carOptionsService: CarOptionsService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ type: InfinityPaginationResponse(CarOption) })
  async findAll(
    @Query() query: FindAllCarOptionsDto,
  ): Promise<InfinityPaginationResponseDto<CarOption>> {
    const page = query?.page ?? 1;
    let limit = query?.limit ?? 50;
    if (limit > 50) limit = 50;

    return infinityPagination(
      await this.carOptionsService.findAllWithPagination({
        paginationOptions: { page, limit },
      }),
      { page, limit },
    );
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', type: Number, required: true })
  @ApiOkResponse({ type: CarOption })
  findById(@Param('id') id: string): Promise<NullableType<CarOption>> {
    return this.carOptionsService.findById(Number(id));
  }
}
