import { IsString, IsNotEmpty, IsEmail, IsEnum } from "class-validator";

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsEmail()
    email: string;

    @IsEnum(["INTERN" , "ADMIN" , "ENGINEER"] , {
        message: 'Valid role required'
    })
    role: "INTERN" | "ADMIN" | "ENGINEER"
}