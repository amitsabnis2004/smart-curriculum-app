// Server-side helper functions for use in API routes

import { NextRequest } from 'next/server';
import { User } from './definitions';

export function getAuthUser(request: NextRequest): User | null {
  // TODO: Extract and validate user from session/JWT
  // This will integrate with NextAuth.js
  return null;
}

export function requireAuth(request: NextRequest): User {
  // TODO: Middleware to require authentication
  const user = getAuthUser(request);
  if (!user) {
    throw new Error('Authentication required');
  }
  return user;
}

export function requireRole(request: NextRequest, allowedRoles: string[]): User {
  // TODO: Middleware to require specific roles
  const user = requireAuth(request);
  if (!allowedRoles.includes(user.role)) {
    throw new Error('Insufficient permissions');
  }
  return user;
}

export function createApiResponse(data: any, status = 200) {
  return Response.json(data, { status });
}

export function createApiError(message: string, status = 400) {
  return Response.json({ error: message }, { status });
}

export function parseRequestBody(request: NextRequest) {
  // TODO: Parse and validate request body
  return request.json();
}

export function validateRequiredFields(data: any, requiredFields: string[]) {
  const missingFields = requiredFields.filter(field => !data[field]);
  if (missingFields.length > 0) {
    throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
  }
}