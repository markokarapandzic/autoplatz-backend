import { PartialType } from '@nestjs/swagger';
import { CreateCarPostDto } from './create-car-post.dto';

export class UpdateCarPostDto extends PartialType(CreateCarPostDto) {}
