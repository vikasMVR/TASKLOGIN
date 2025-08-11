import { Module } from '@nestjs/common';
import { TasksModule } from './tasks/tasks.module';
import { TeacherModule } from './teacher/teacher.module';
import { StudentModule } from './student/student.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [TasksModule, TeacherModule, StudentModule, AuthModule],
})
export class AppModule {}
