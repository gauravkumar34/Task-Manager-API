import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '../../users/user.entity';

export const ROLES_KEY = 'roles';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // Read roles from @Roles() decorator on the handler or controller
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY, [
      context.getHandler(),   // method-level decorator
      context.getClass(),     // class-level decorator
    ]);

    if (!requiredRoles) return true; // no @Roles() = publicly accessible after JWT check

    const { user } = context.switchToHttp().getRequest();
    return requiredRoles.includes(user.role);
    // true = allow, false = NestJS throws 403 automatically
  }
}