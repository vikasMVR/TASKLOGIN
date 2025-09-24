import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { TasksService } from '../tasks/tasks.service';
import { User, Role } from '../tasks/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private readonly tasksService: TasksService,
    private readonly jwtService: JwtService,
  ) {}

  
  async validateUser(username: string, password: string): Promise<User | null> {
    const user = await this.tasksService.validateUser(username, password);
    if (!user) return null;
    return user; 
  }

  
  async login(username: string, password: string) {
    const user = await this.tasksService.validateUser(username, password);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials'); // 401
    }

    
    const { password: _, ...result } = user;
    const payload = { username: result.username, sub: result.id, role: result.role };
    return { access_token: this.jwtService.sign(payload) };
  }

  
  async register(username: string, password: string, userRole: string) {
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser: User = {
      id: Date.now(),
      username,
      password: hashedPassword,
      role:
        userRole.toUpperCase() === 'TEACHER'
          ? Role.TEACHER
          : Role.STUDENT,
    };

    await this .tasksService.addUser(newUser);

    return{message: 'User registered sucessfully'};
  }
}
