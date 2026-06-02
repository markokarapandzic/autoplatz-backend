import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Query,
} from '@nestjs/common';
import { ApiOkResponse, ApiParam, ApiTags } from '@nestjs/swagger';
import { ModelsService } from './models.service';
import { Model } from './domain/model';
import {
  InfinityPaginationResponse,
  InfinityPaginationResponseDto,
} from '../utils/dto/infinity-pagination-response.dto';
import { infinityPagination } from '../utils/infinity-pagination';
import { FindAllModelsDto } from './dto/find-all-models.dto';
import { NullableType } from '../utils/types/nullable.type';

@ApiTags('Models')
@Controller({ path: 'models', version: '1' })
export class ModelsController {
  constructor(private readonly modelsService: ModelsService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ type: InfinityPaginationResponse(Model) })
  async findAll(
    @Query() query: FindAllModelsDto,
  ): Promise<InfinityPaginationResponseDto<Model>> {
    const page = query?.page ?? 1;
    let limit = query?.limit ?? 10;
    if (limit > 50) limit = 50;

    return infinityPagination(
      await this.modelsService.findAllWithPagination({
        paginationOptions: { page, limit },
        makeId: query.makeId,
      }),
      { page, limit },
    );
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', type: Number, required: true })
  @ApiOkResponse({ type: Model })
  findById(@Param('id') id: string): Promise<NullableType<Model>> {
    return this.modelsService.findById(Number(id));
  }
}
