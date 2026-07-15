export interface PermissionRule {
  resource: string;
  actions: string[];
  ownership?: "own";
}

export interface Role {
  allow: PermissionRule[];
  deny?: PermissionRule[];
}

export interface PermissionMatrix {
  [roleName: string]: Role;
}
export interface User {
  roles: string[];
  id: string;
}
export interface Resource {
  ownerId: string;
}
