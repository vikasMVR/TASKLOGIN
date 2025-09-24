import { Injectable, OnModuleInit } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { Role, User } from './user.entity';

@Injectable()
export class TasksService implements OnModuleInit {
  async create(data:any): Promise<any>{
    return { message: 'Task created',data};
  }
  private users: User[] = [];


  async onModuleInit() {
    await this.init();
  }

  private async init() {
    this.users = [
      {
        id: 1,
        username: 'student1',
        password: await bcrypt.hash('pass123', 10),
        role: Role.STUDENT,
      },
      {
        id: 2,
        username: 'teacher1',
        password: await bcrypt.hash('pass124', 10),
        role: Role.TEACHER,
      },
    ];
  }

  async findByUsername(username: string): Promise<User | undefined> {
    return this.users.find(u => u.username === username);
  }

 async validateUser(username: string, pass: string): Promise<any> {
  const user = await this.findByUsername(username);
  console.log('Found user:', user);
  
  if (!user) {
    console.log('User not found');
    return null;
  }

  const passwordMatch = await bcrypt.compare(pass, user.password);
  console.log('Password match:', passwordMatch);

  if (passwordMatch) {
    const { password, ...result } = user;
    return result;
  }
  
  console.log('Password mismatch');
  return null;
}
async addUser(user: User): Promise<void> {
  this.users.push(user);
  console.log('User added:', user.username);
}
}
