import { PermissionMatrix } from "../types/permission";

export function validateMatrix(matrix: PermissionMatrix): void {
  for (const roleName in matrix) {
    const role = matrix[roleName];

    if (!Array.isArray(role.allow)) {
      throw new Error(`Role "${roleName}" must have an allow array.`);
    }

    for (const rule of role.allow) {
      if (!rule.resource) {
        throw new Error(
          `A permission rule in "${roleName}" is missing a resource.`,
        );
      }

      if (!Array.isArray(rule.actions)) {
        throw new Error(`The actions for "${roleName}" must be an array.`);
      }

      if (rule.actions.length === 0) {
        throw new Error(`The actions array for "${roleName}" cannot be empty.`);
      }
    }
  }
}
