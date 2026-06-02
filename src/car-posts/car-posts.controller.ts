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
  Request,
} from '@nestjs/common';
import { CarPostsService } from './car-posts.service';
import { CreateCarPostDto } from './dto/create-car-post.dto';
import { UpdateCarPostDto } from './dto/update-car-post.dto';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { CarPost } from './domain/car-post';
import { AuthGuard } from '@nestjs/passport';
import {
  InfinityPaginationResponse,
  InfinityPaginationResponseDto,
} from '../utils/dto/infinity-pagination-response.dto';
import { infinityPagination } from '../utils/infinity-pagination';
import { FindAllCarPostsDto } from './dto/find-all-car-posts.dto';
import { NullableType } from '../utils/types/nullable.type';
import { CarPostStatusEnum } from './car-post-status.enum';

@ApiTags('Car Posts')
@Controller({ path: 'car-posts', version: '1' })
export class CarPostsController {
  constructor(private readonly carPostsService: CarPostsService) {}

  @Post()
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.CREATED)
  @ApiCreatedResponse({ type: CarPost })
  create(
    @Request() request: any,
    @Body() createCarPostDto: CreateCarPostDto,
  ): Promise<CarPost> {
    return this.carPostsService.create(createCarPostDto, request.user.id);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ type: InfinityPaginationResponse(CarPost) })
  async findAll(
    @Query() query: FindAllCarPostsDto,
  ): Promise<InfinityPaginationResponseDto<CarPost>> {
    const page = query?.page ?? 1;
    let limit = query?.limit ?? 10;
    if (limit > 50) limit = 50;

    return infinityPagination(
      await this.carPostsService.findAllWithPagination({
        paginationOptions: { page, limit },
        filters: {
          makeId: query.makeId,
          modelId: query.modelId,
          yearFrom: query.yearFrom,
          yearTo: query.yearTo,
          priceFrom: query.priceFrom,
          priceTo: query.priceTo,
          fuelTypeId: query.fuelTypeId,
          carTypeId: query.carTypeId,
          transmissionId: query.transmissionId,
          status: query.status ?? CarPostStatusEnum.active,
        },
      }),
      { page, limit },
    );
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', type: Number, required: true })
  @ApiOkResponse({ type: CarPost })
  findById(@Param('id') id: string): Promise<NullableType<CarPost>> {
    return this.carPostsService.findById(Number(id));
  }

  @Patch(':id/publish')
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', type: Number, required: true })
  @ApiOkResponse({ type: CarPost })
  publish(@Param('id') id: string): Promise<CarPost | null> {
    return this.carPostsService.publish(Number(id));
  }

  @Patch(':id')
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', type: Number, required: true })
  @ApiOkResponse({ type: CarPost })
  update(
    @Param('id') id: string,
    @Body() updateCarPostDto: UpdateCarPostDto,
  ): Promise<CarPost | null> {
    return this.carPostsService.update(Number(id), updateCarPostDto);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiParam({ name: 'id', type: Number, required: true })
  remove(@Param('id') id: string): Promise<void> {
    return this.carPostsService.remove(Number(id));
  }
}
