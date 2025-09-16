/* eslint-disable prettier/prettier */
import { Body, Controller, Delete, Get, Param, Patch, Post, Query, ParseIntPipe, ValidationPipe } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user-dto';
import { UpdateUserDto } from './dto/update-user-dto';

@Controller('users')
export class UsersController {

    constructor(private readonly userService: UsersService) {}
    @Get()
    findAll(@Query('role') role? : 'INTERN' | 'ADMIN' | 'ENGINEER') {
        return this.userService.findAll(role)
    }

    @Get("interns")
    findAllInterns(@Query('role') role: string) {
          //Static route will always comes before dynamic route
        return this.userService.findInterns(role)
    }


    @Get(":id") 
        findOne(@Param('id', ParseIntPipe) id: number) {
            return this.userService.findOne(id)
        }

    @Post()
    create(@Body(ValidationPipe) createUserDto: CreateUserDto) {
        return this.userService.create(createUserDto)
    }

    @Patch(":id")
    updateUser (@Param('id', ParseIntPipe) id: number, @Body(ValidationPipe) updateUserDto: UpdateUserDto) {
        return this.userService.update(id, updateUserDto)
    }

    @Delete(":id")
    deleteUser(@Param('id', ParseIntPipe) id:number) {
        return this.userService.delete(id)
    }
} 
