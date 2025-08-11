import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { JwtModule } from '@nestjs/jwt';


@Module({
  imports: [
    JwtModule.register({
      secret: 'your_jwt_secret',
      signOptions: { expiresIn: '1h'},
    })
  ],

  
  providers: [TasksService]
})
export class TasksModule {}
