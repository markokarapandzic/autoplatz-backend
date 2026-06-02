import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Query,
} from '@nestjs/common';
import { ApiOkResponse, ApiParam, ApiTags } from '@nestjs/swagger';
import { TransmissionsService } from './transmissions.service';
import { Transmission } from './domain/transmission';
import {
  InfinityPaginationResponse,
  InfinityPaginationResponseDto,
} from '../utils/dto/infinity-pagination-response.dto';
import { infinityPagination } from '../utils/infinity-pagination';
import { FindAllTransmissionsDto } from './dto/find-all-transmissions.dto';
import { NullableType } from '../utils/types/nullable.type';

@ApiTags('Transmissions')
@Controller({ path: 'transmissions', version: '1' })
export class TransmissionsController {
  constructor(private readonly transmissionsService: TransmissionsService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ type: InfinityPaginationResponse(Transmission) })
  async findAll(
    @Query() query: FindAllTransmissionsDto,
  ): Promise<InfinityPaginationResponseDto<Transmission>> {
    const page = query?.page ?? 1;
    let limit = query?.limit ?? 50;
    if (limit > 50) limit = 50;

    return infinityPagination(
      await this.transmissionsService.findAllWithPagination({
        paginationOptions: { page, limit },
      }),
      { page, limit },
    );
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', type: Number, required: true })
  @ApiOkResponse({ type: Transmission })
  findById(@Param('id') id: string): Promise<NullableType<Transmission>> {
    return this.transmissionsService.findById(Number(id));
  }
}
