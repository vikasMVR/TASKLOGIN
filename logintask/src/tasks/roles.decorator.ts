import { SetMetadata } from "@nestjs/common";
import { Role } from "./user.entity";

export const RoleAccess =  (role: Role) =>SetMetadata('role', role);