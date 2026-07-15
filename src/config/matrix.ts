import { PermissionMatrix } from "../types/permission";

export const matrix: PermissionMatrix = {
  admin: {
    allow: [
      {
        resource: "article",
        actions: ["create", "read", "update", "delete"],
      },
      {
        resource: "user",
        actions: ["create", "read", "update", "delete"],
      },
    ],
  },

  editor: {
    allow: [
      {
        resource: "article",
        actions: ["read", "update"],
      },
    ],
  },

  viewer: {
    allow: [
      {
        resource: "article",
        actions: ["read"],
      },
    ],
  },
};
