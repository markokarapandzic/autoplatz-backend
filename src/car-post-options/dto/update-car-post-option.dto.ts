// Don't forget to use the class-validator decorators in the DTO properties.
// import { Allow } from 'class-validator';

import { PartialType } from '@nestjs/swagger';
import { CreateCarPostOptionDto } from './create-car-post-option.dto';

export class UpdateCarPostOptionDto extends PartialType(
  CreateCarPostOptionDto,
) {}
