import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Query,
} from '@nestjs/common';
import { ApiOkResponse, ApiParam, ApiTags } from '@nestjs/swagger';
import { EngineTypesService } from './engine-types.service';
import { EngineType } from './domain/engine-type';
import {
  InfinityPaginationResponse,
  InfinityPaginationResponseDto,
} from '../utils/dto/infinity-pagination-response.dto';
import { infinityPagination } from '../utils/infinity-pagination';
import { FindAllEngineTypesDto } from './dto/find-all-engine-types.dto';
import { NullableType } from '../utils/types/nullable.type';

@ApiTags('Engine Types')
@Controller({ path: 'engine-types', version: '1' })
export class EngineTypesController {
  constructor(private readonly engineTypesService: EngineTypesService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ type: InfinityPaginationResponse(EngineType) })
  async findAll(
    @Query() query: FindAllEngineTypesDto,
  ): Promise<InfinityPaginationResponseDto<EngineType>> {
    const page = query?.page ?? 1;
    let limit = query?.limit ?? 10;
    if (limit > 50) limit = 50;

    return infinityPagination(
      await this.engineTypesService.findAllWithPagination({
        paginationOptions: { page, limit },
        modelId: query.modelId,
      }),
      { page, limit },
    );
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', type: Number, required: true })
  @ApiOkResponse({ type: EngineType })
  findById(@Param('id') id: string): Promise<NullableType<EngineType>> {
    return this.engineTypesService.findById(Number(id));
  }
}
