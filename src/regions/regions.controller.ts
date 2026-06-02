import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Query,
} from '@nestjs/common';
import { ApiOkResponse, ApiParam, ApiTags } from '@nestjs/swagger';
import { RegionsService } from './regions.service';
import { Region } from './domain/region';
import {
  InfinityPaginationResponse,
  InfinityPaginationResponseDto,
} from '../utils/dto/infinity-pagination-response.dto';
import { infinityPagination } from '../utils/infinity-pagination';
import { FindAllRegionsDto } from './dto/find-all-regions.dto';
import { NullableType } from '../utils/types/nullable.type';

@ApiTags('Regions')
@Controller({ path: 'regions', version: '1' })
export class RegionsController {
  constructor(private readonly regionsService: RegionsService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ type: InfinityPaginationResponse(Region) })
  async findAll(
    @Query() query: FindAllRegionsDto,
  ): Promise<InfinityPaginationResponseDto<Region>> {
    const page = query?.page ?? 1;
    let limit = query?.limit ?? 50;
    if (limit > 50) limit = 50;

    return infinityPagination(
      await this.regionsService.findAllWithPagination({
        paginationOptions: { page, limit },
        countryId: query.countryId,
      }),
      { page, limit },
    );
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', type: Number, required: true })
  @ApiOkResponse({ type: Region })
  findById(@Param('id') id: string): Promise<NullableType<Region>> {
    return this.regionsService.findById(Number(id));
  }
}
