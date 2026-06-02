import {
  Controller,
  Get,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { CarPostPricesService } from './car-post-prices.service';
import { ApiOkResponse, ApiParam, ApiTags } from '@nestjs/swagger';
import { CarPostPrice } from './domain/car-post-price';
import {
  InfinityPaginationResponse,
  InfinityPaginationResponseDto,
} from '../utils/dto/infinity-pagination-response.dto';
import { infinityPagination } from '../utils/infinity-pagination';
import { FindAllCarPostPricesDto } from './dto/find-all-car-post-prices.dto';
import { NullableType } from '../utils/types/nullable.type';

@ApiTags('Car Post Prices')
@Controller({ path: 'car-post-prices', version: '1' })
export class CarPostPricesController {
  constructor(private readonly carPostPricesService: CarPostPricesService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ type: InfinityPaginationResponse(CarPostPrice) })
  async findAll(
    @Query() query: FindAllCarPostPricesDto,
  ): Promise<InfinityPaginationResponseDto<CarPostPrice>> {
    const page = query?.page ?? 1;
    let limit = query?.limit ?? 10;
    if (limit > 50) limit = 50;

    return infinityPagination(
      await this.carPostPricesService.findAllWithPagination({
        paginationOptions: { page, limit },
        carPostId: query.carPostId,
      }),
      { page, limit },
    );
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', type: Number, required: true })
  @ApiOkResponse({ type: CarPostPrice })
  findById(@Param('id') id: string): Promise<NullableType<CarPostPrice>> {
    return this.carPostPricesService.findById(Number(id));
  }
}
