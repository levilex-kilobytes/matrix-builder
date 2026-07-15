import { PermissionMatrix } from "../types/permission";

export const matrix: PermissionMatrix = {
  admin: {
    allow: [
      {
        resource: "article",
        actions: ["*"],
      },
      {
        resource: "user",
        actions: ["*"],
      },
    ],

    deny: [
      {
        resource: "user",
        actions: ["delete"],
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
