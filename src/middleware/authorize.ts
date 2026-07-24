import { Request, Response, NextFunction } from "express";
import { hasPermission } from "../services/permissionService";
import { User, Resource } from "../types/permission";

export function authorize(action: string, resourceType: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as Request & { user: User }).user;
    const resource = (req as Request & { resource: Resource }).resource;

    const allowed = hasPermission(user, action, resourceType, resource);

    if (!allowed) {
      return res.status(403).json({
        message: "Forbidden",
      });
    }

    next();
  };
}
