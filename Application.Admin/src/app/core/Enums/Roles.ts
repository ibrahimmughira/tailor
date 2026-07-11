export const ROLES = {} as const;
export type Role = (typeof ROLES)[keyof typeof ROLES];
