export type UserRole = 'admin' | 'supervisor' | 'operator' | 'quality';

export interface IUser {
  id: string;
  email: string;
  fullName: string;
  Roles: UserRole;
  factorySection?: string;
  permissions: string[];
  avatar?: string;
  createdAt: Date;
  lastLogin?: Date;
}
