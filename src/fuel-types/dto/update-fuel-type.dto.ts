// Don't forget to use the class-validator decorators in the DTO properties.
// import { Allow } from 'class-validator';

import { PartialType } from '@nestjs/swagger';
import { CreateFuelTypeDto } from './create-fuel-type.dto';

export class UpdateFuelTypeDto extends PartialType(CreateFuelTypeDto) {}
