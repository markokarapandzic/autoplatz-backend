// Don't forget to use the class-validator decorators in the DTO properties.
// import { Allow } from 'class-validator';

import { PartialType } from '@nestjs/swagger';
import { CreateCarOptionValueDto } from './create-car-option-value.dto';

export class UpdateCarOptionValueDto extends PartialType(
  CreateCarOptionValueDto,
) {}
