import { IsNumber, IsString } from "class-validator";
import { isStringObject } from "util/types";

export class MessageDTO {
    @IsString()
    nom: string;
    @IsString()
    prenom: string;
    @IsNumber()
    age: number;

}
