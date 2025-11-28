import { IsNumber, IsString } from "class-validator";
import { isStringObject } from "util/types";
import { IsEmail, IsNotEmpty } from 'class-validator';

export class CreateUserDto {
  
  @IsNotEmpty({ message: 'username est obligatoire.' })
  username: string;

  @IsNotEmpty({ message: 'email est obligatoire.' })
  @IsEmail({}, { message: 'Veuillez fournir une adresse email valide.' })
  email: string;

  @IsNotEmpty({ message: 'password est obligatoire.' })
  password: string;

  @IsNotEmpty({ message: 'status est obligatoire.' })
  status: string;
}
