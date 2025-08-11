import { Module } from '@nestjs/common';
import { TeacherController } from 'src/teacher/teacher.controller';

@Module({
    controllers: [TeacherController]
})
export class TeacherModule {}
