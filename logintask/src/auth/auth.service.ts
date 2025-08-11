import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { TasksService } from 'src/tasks/tasks.service';
@Injectable()
export class AuthService {
  constructor(
    private tasksService: TasksService,
    private jwtService: JwtService,
  ) {}

  async validateUser(username: string, pass: string): Promise<any> {
    const user = await this.tasksService.findByUsername(username);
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

  async login(user: any) {
    const payload = { username: user.username, sub: user.id, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async register(username: string, password: string, role: string) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await this.tasksService.create({
      username,
      password: hashedPassword,
      role,
    });
    return newUser;
  }
}
