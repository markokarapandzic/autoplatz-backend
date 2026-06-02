import {
  Controller,
  Get,
  Post,
  Body,
  Delete,
  Param,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
  Request,
} from '@nestjs/common';
import { FavouritesService } from './favourites.service';
import { CreateFavouriteDto } from './dto/create-favourite.dto';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { Favourite } from './domain/favourite';
import { AuthGuard } from '@nestjs/passport';
import {
  InfinityPaginationResponse,
  InfinityPaginationResponseDto,
} from '../utils/dto/infinity-pagination-response.dto';
import { infinityPagination } from '../utils/infinity-pagination';
import { FindAllFavouritesDto } from './dto/find-all-favourites.dto';
import { NullableType } from '../utils/types/nullable.type';

@ApiTags('Favourites')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller({ path: 'favourites', version: '1' })
export class FavouritesController {
  constructor(private readonly favouritesService: FavouritesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiCreatedResponse({ type: Favourite })
  create(
    @Request() request,
    @Body() dto: CreateFavouriteDto,
  ): Promise<Favourite> {
    return this.favouritesService.create(dto, request.user.id);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({ type: InfinityPaginationResponse(Favourite) })
  async findAll(
    @Request() request,
    @Query() query: FindAllFavouritesDto,
  ): Promise<InfinityPaginationResponseDto<Favourite>> {
    const page = query?.page ?? 1;
    let limit = query?.limit ?? 10;
    if (limit > 50) limit = 50;

    return infinityPagination(
      await this.favouritesService.findAllWithPagination({
        paginationOptions: { page, limit },
        userId: request.user.id,
      }),
      { page, limit },
    );
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiParam({ name: 'id', type: Number, required: true })
  @ApiOkResponse({ type: Favourite })
  findById(@Param('id') id: string): Promise<NullableType<Favourite>> {
    return this.favouritesService.findById(Number(id));
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiParam({ name: 'id', type: Number, required: true })
  remove(@Param('id') id: string): Promise<void> {
    return this.favouritesService.remove(Number(id));
  }
}
