// Don't forget to use the class-validator decorators in the DTO properties.
// import { Allow } from 'class-validator';

import { PartialType } from '@nestjs/swagger';
import { CreateTransmissionDto } from './create-transmission.dto';

export class UpdateTransmissionDto extends PartialType(CreateTransmissionDto) {}
