import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../tasks/roles.guard';
import { RoleAccess } from '../tasks/roles.decorator';
import { Role } from '../tasks/user.entity';

@Controller('teacher')
export class TeacherController {
  @UseGuards(JwtAuthGuard, RolesGuard)
  @RoleAccess(Role.TEACHER)
  @Get('dashboard')
  getTeacherDashboard() {
    try {
    console.log('Teacher dashboard accesed');
    return { message: 'welcome Teacher!'};
    } catch (error) {
      console.error('Error in dashboard:', error);
      throw error;
    }
}
}
