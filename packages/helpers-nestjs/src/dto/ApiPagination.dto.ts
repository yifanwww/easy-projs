import { IsUndefinable } from '@easy-lib/helpers-class-validator';
import { Transform } from 'class-transformer';
import { IsInt, IsPositive } from 'class-validator';

export interface ApiPagination {
  page?: number;
  page_size?: number;
}

export class ApiPaginationQueryDto implements ApiPagination {
  @Transform(({ value }) => (value === '' ? undefined : Number(value)))
  @IsUndefinable()
  @IsInt()
  @IsPositive()
  page?: number;

  @Transform(({ value }) => (value === '' ? undefined : Number(value)))
  @IsUndefinable()
  @IsInt()
  @IsPositive()
  page_size?: number;
}
