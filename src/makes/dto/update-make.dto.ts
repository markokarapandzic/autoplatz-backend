// Don't forget to use the class-validator decorators in the DTO properties.
// import { Allow } from 'class-validator';

import { PartialType } from '@nestjs/swagger';
import { CreateMakeDto } from './create-make.dto';

export class UpdateMakeDto extends PartialType(CreateMakeDto) {}
