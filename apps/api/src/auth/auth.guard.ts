import {
  type CanActivate,
  type ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { IncomingMessage } from 'node:http';

import { readOptionalUser } from './logic/read-optional-user.js';

export type AuthenticatedRequest = IncomingMessage & { userEmail?: string };

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const email = readOptionalUser(request);
    if (!email) throw new UnauthorizedException('Sign in to continue');

    request.userEmail = email;
    return true;
  }
}
