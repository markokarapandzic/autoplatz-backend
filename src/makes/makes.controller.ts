import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Query,
} from '@nestjs/common';
import { ApiOkResponse, ApiParam, ApiTags } from '@nestjs/swagger';
import { MakesService } from './makes.service';
import { Make } from './domain/make';
import {
  InfinityPaginationResponse,
  InfinityPaginationResponseDto,
} from '../utils/dto/infinity-pagination-response.dto';
import { infinityPagination } from '../utils/infinity-pagination';
import { FindAllMakesDto } from './dto/find-all-makes.dto';
import { NullableType } from '../utils/types/nullable.type';

@ApiTags('Makes')
@Controller({ path: 'makes', version: '1' })
export class MakesController {
  constructor(private readonly makesService: MakesService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ type: InfinityPaginationResponse(Make) })
  async findAll(
    @Query() query: FindAllMakesDto,
  ): Promise<InfinityPaginationResponseDto<Make>> {
    const page = query?.page ?? 1;
    let limit = query?.limit ?? 10;
    if (limit > 50) limit = 50;

    return infinityPagination(
      await this.makesService.findAllWithPagination({
        paginationOptions: { page, limit },
      }),
      { page, limit },
    );
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', type: Number, required: true })
  @ApiOkResponse({ type: Make })
  findById(@Param('id') id: string): Promise<NullableType<Make>> {
    return this.makesService.findById(Number(id));
  }
}
