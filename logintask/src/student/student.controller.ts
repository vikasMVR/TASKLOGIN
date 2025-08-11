// student.controller.ts
import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../tasks/roles.guard';
import { RoleAccess } from '../tasks/roles.decorator';
import { Role } from '../tasks/user.entity';

@Controller('student')
export class StudentController {
  @UseGuards(JwtAuthGuard, RolesGuard)
  @RoleAccess(Role.STUDENT)
  @Get('dashboard')
  getStudentDashboard() {
    return { message: 'Welcome Student!' };
  }
}
