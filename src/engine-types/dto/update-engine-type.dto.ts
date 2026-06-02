// Don't forget to use the class-validator decorators in the DTO properties.
// import { Allow } from 'class-validator';

import { PartialType } from '@nestjs/swagger';
import { CreateEngineTypeDto } from './create-engine-type.dto';

export class UpdateEngineTypeDto extends PartialType(CreateEngineTypeDto) {}
