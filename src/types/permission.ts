export interface PermissionRule {
  resource: string;
  actions: string[];
}

export interface Role {
  allow: PermissionRule[];
}

export interface PermissionMatrix {
  [roleName: string]: Role;
}
export interface User {
  roles: string[];
}
