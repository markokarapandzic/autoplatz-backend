// Don't forget to use the class-validator decorators in the DTO properties.
// import { Allow } from 'class-validator';

import { PartialType } from '@nestjs/swagger';
import { CreateDrivetrainDto } from './create-drivetrain.dto';

export class UpdateDrivetrainDto extends PartialType(CreateDrivetrainDto) {}
