import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsNumberString } from 'class-validator';

export class SearchUserDto {
  @ApiPropertyOptional({
    description: 'Search keyword (name or email)',
    example: 'john',
  })
  @IsOptional()
  @IsString()
  q?: string;

  @ApiPropertyOptional({
    description: 'Pagination offset',
    example: '0',
    default: '0',
  })
  @IsOptional()
  @IsNumberString({}, { message: 'start must be a number' })
  start?: string;

  @ApiPropertyOptional({
    description: 'Number of records to return',
    example: '10',
    default: '10',
  })
  @IsOptional()
  @IsNumberString({}, { message: 'limit must be a number' })
  limit?: string;
}
