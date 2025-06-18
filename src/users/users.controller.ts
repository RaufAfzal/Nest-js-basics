/* eslint-disable prettier/prettier */
import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { UsersService } from './users.service';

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
        findOne(@Param('id') id: string) {
            return this.userService.findOne(Number(id))
        }

    @Post()
    create(@Body() user: {name:string, email: string, role: "INTERN" | "ENGINEER" | "ADMIN"}) {
        return this.userService.create(user)
    }

    @Patch(":id")
    updateUser (@Param('id') id: string, @Body() userUpdate: {name:string, email: string, role: "INTERN" | "ENGINEER" | "ADMIN"}) {
        return this.userService.update(Number(id), userUpdate)
    }

    @Delete(":id")
    deleteUser(@Param('id') id:string) {
        return this.userService.delete(Number(id))
    }
} 
