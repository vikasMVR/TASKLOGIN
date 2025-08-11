import { Module } from '@nestjs/common';
import { StudentController } from 'src/student/student.controller';

@Module({
    controllers : [StudentController]
})
export class StudentModule {}
