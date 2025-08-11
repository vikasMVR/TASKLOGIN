import { Injectable } from '@nestjs/common';

@Injectable()
export class StudentService {
  getDashboard() {
    return {
      message: 'Welcome to the Student Dashboard',
    };
  }
}
