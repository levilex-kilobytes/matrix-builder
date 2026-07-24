import { matrix } from "../config/matrix";
import { validateMatrix } from "../validators/matrixValidator";
import { PermissionMatrix, Resource, User } from "../types/permission";

validateMatrix(matrix);

export function getPermissionMatrix(): PermissionMatrix {
  return matrix;
}

export function hasPermission(
  user: User,
  action: string,
  resourceType: string,
  resource: Resource,
): boolean {
  const permissionMatrix = getPermissionMatrix();

  if (user.roles.length === 0) {
    return false;
  }

  let allowed = false;

  for (const roleName of user.roles) {
    const role = permissionMatrix[roleName];

    if (!role) {
      continue;
    }

    if (role.deny) {
      for (const rule of role.deny) {
        const sameResource = rule.resource === resourceType;
        const sameAction =
          rule.actions.includes(action) || rule.actions.includes("*");

        if (sameResource && sameAction) {
          return false;
        }
      }
    }

    for (const rule of role.allow) {
      const sameResource = rule.resource === resourceType;
      const sameAction =
        rule.actions.includes(action) || rule.actions.includes("*");

      if (!sameResource || !sameAction) {
        continue;
      }

      if (rule.ownership === "own") {
        if (user.id === resource.ownerId) {
          allowed = true;
        }

        continue;
      }

      allowed = true;
    }
  }

  return allowed;
}
