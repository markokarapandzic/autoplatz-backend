import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Query,
} from '@nestjs/common';
import { ApiOkResponse, ApiParam, ApiTags } from '@nestjs/swagger';
import { EmissionClassesService } from './emission-classes.service';
import { EmissionClass } from './domain/emission-class';
import {
  InfinityPaginationResponse,
  InfinityPaginationResponseDto,
} from '../utils/dto/infinity-pagination-response.dto';
import { infinityPagination } from '../utils/infinity-pagination';
import { FindAllEmissionClassesDto } from './dto/find-all-emission-classes.dto';
import { NullableType } from '../utils/types/nullable.type';

@ApiTags('Emission Classes')
@Controller({ path: 'emission-classes', version: '1' })
export class EmissionClassesController {
  constructor(
    private readonly emissionClassesService: EmissionClassesService,
  ) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ type: InfinityPaginationResponse(EmissionClass) })
  async findAll(
    @Query() query: FindAllEmissionClassesDto,
  ): Promise<InfinityPaginationResponseDto<EmissionClass>> {
    const page = query?.page ?? 1;
    let limit = query?.limit ?? 50;
    if (limit > 50) limit = 50;

    return infinityPagination(
      await this.emissionClassesService.findAllWithPagination({
        paginationOptions: { page, limit },
      }),
      { page, limit },
    );
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', type: Number, required: true })
  @ApiOkResponse({ type: EmissionClass })
  findById(@Param('id') id: string): Promise<NullableType<EmissionClass>> {
    return this.emissionClassesService.findById(Number(id));
  }
}
