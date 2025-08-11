import { Injectable } from '@nestjs/common';

@Injectable()
export class TeacherService {
  getDashboard() {
    return {
      message: 'Welcome to the Teacher Dashboard',
    };
  }
}
