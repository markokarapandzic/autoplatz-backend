// Don't forget to use the class-validator decorators in the DTO properties.
// import { Allow } from 'class-validator';

import { PartialType } from '@nestjs/swagger';
import { CreateCarPostImageDto } from './create-car-post-image.dto';

export class UpdateCarPostImageDto extends PartialType(CreateCarPostImageDto) {}
