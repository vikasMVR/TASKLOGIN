
export enum Role {
  STUDENT = 'student',
  TEACHER = 'teacher',
}

export class User {
  id: number;
  username: string;
  password: string;
  role: Role;
}
