import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class SendTransactionalDto {
  @IsEmail()
  @MaxLength(320)
  to: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  subject: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(10000)
  message: string;
}
