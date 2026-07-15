import { matrix } from "../config/matrix";
import { validateMatrix } from "../validators/matrixValidator";
import { PermissionMatrix } from "../types/permission";

validateMatrix(matrix);
export function getPermissionMatrix(): PermissionMatrix {
  return matrix;
}
