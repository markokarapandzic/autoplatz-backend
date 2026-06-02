// Don't forget to use the class-validator decorators in the DTO properties.
// import { Allow } from 'class-validator';

import { PartialType } from '@nestjs/swagger';
import { CreateCarOptionDto } from './create-car-option.dto';

export class UpdateCarOptionDto extends PartialType(CreateCarOptionDto) {}
