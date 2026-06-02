// Don't forget to use the class-validator decorators in the DTO properties.
// import { Allow } from 'class-validator';

import { PartialType } from '@nestjs/swagger';
import { CreateCarPostPriceDto } from './create-car-post-price.dto';

export class UpdateCarPostPriceDto extends PartialType(CreateCarPostPriceDto) {}
