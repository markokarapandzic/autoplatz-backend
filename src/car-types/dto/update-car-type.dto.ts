// Don't forget to use the class-validator decorators in the DTO properties.
// import { Allow } from 'class-validator';

import { PartialType } from '@nestjs/swagger';
import { CreateCarTypeDto } from './create-car-type.dto';

export class UpdateCarTypeDto extends PartialType(CreateCarTypeDto) {}
