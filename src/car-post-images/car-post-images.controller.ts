import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { CarPostImagesService } from './car-post-images.service';
import { CreateCarPostImageDto } from './dto/create-car-post-image.dto';
import { UpdateCarPostImageDto } from './dto/update-car-post-image.dto';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { CarPostImage } from './domain/car-post-image';
import { AuthGuard } from '@nestjs/passport';
import {
  InfinityPaginationResponse,
  InfinityPaginationResponseDto,
} from '../utils/dto/infinity-pagination-response.dto';
import { infinityPagination } from '../utils/infinity-pagination';
import { FindAllCarPostImagesDto } from './dto/find-all-car-post-images.dto';
import { NullableType } from '../utils/types/nullable.type';

@ApiTags('Car Post Images')
@Controller({ path: 'car-post-images', version: '1' })
export class CarPostImagesController {
  constructor(private readonly carPostImagesService: CarPostImagesService) {}

  @Post()
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.CREATED)
  @ApiCreatedResponse({ type: CarPostImage })
  create(@Body() dto: CreateCarPostImageDto): Promise<CarPostImage> {
    return this.carPostImagesService.create(dto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ type: InfinityPaginationResponse(CarPostImage) })
  async findAll(
    @Query() query: FindAllCarPostImagesDto,
  ): Promise<InfinityPaginationResponseDto<CarPostImage>> {
    const page = query?.page ?? 1;
    let limit = query?.limit ?? 10;
    if (limit > 50) limit = 50;

    return infinityPagination(
      await this.carPostImagesService.findAllWithPagination({
        paginationOptions: { page, limit },
        carPostId: query.carPostId,
      }),
      { page, limit },
    );
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', type: Number, required: true })
  @ApiOkResponse({ type: CarPostImage })
  findById(@Param('id') id: string): Promise<NullableType<CarPostImage>> {
    return this.carPostImagesService.findById(Number(id));
  }

  @Patch(':id')
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', type: Number, required: true })
  @ApiOkResponse({ type: CarPostImage })
  update(@Param('id') id: string, @Body() dto: UpdateCarPostImageDto) {
    return this.carPostImagesService.update(Number(id), dto);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiParam({ name: 'id', type: Number, required: true })
  remove(@Param('id') id: string): Promise<void> {
    return this.carPostImagesService.remove(Number(id));
  }
}
