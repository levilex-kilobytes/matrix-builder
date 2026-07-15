import { matrix } from "../config/matrix";
import { validateMatrix } from "../validators/matrixValidator";
import { PermissionMatrix, User } from "../types/permission";

validateMatrix(matrix);
export function getPermissionMatrix(): PermissionMatrix {
  return matrix;
}

export function hasPermission(
  user: User,
  action: string,
  resource: string,
): boolean {
  const permissionMatrix = getPermissionMatrix();

  if (user.roles.length === 0) {
    return false;
  }

  for (const roleName of user.roles) {
    const role = permissionMatrix[roleName];

    if (!role) {
      continue;
    }

    for (const rule of role.allow) {
      const sameResource = rule.resource === resource;
      const sameAction = rule.actions.includes(action);

      if (sameResource && sameAction) {
        return true;
      }
    }
  }

  return false;
}
