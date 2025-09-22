import { Expose } from 'class-transformer';

export class AuthResponseDto {
  @Expose()
  access_token: string;

  @Expose()
  user: {
    id: number;
    name: string;
    email: string;
    role: string;
  };
}
