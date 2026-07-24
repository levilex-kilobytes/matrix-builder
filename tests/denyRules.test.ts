import { describe, expect, it } from "vitest";
import { hasPermission } from "../src/services/permissionService";

describe("Deny Rules", () => {
  it("denies an action even when another rule allows it", () => {
    const user = {
      id: "admin-1",
      roles: ["admin"],
    };

    const resource = {
      ownerId: "user-1",
    };

    expect(hasPermission(user, "delete", "user", resource)).toBe(false);
  });

  it("denies an action even when a wildcard allows it", () => {
    const user = {
      id: "admin-1",
      roles: ["admin"],
    };

    const resource = {
      ownerId: "user-1",
    };

    expect(hasPermission(user, "delete", "user", resource)).toBe(false);
  });

  it("denies access when the allow and deny come from different roles", () => {
    const user = {
      id: "admin-1",
      roles: ["admin", "viewer"],
    };

    const resource = {
      ownerId: "user-1",
    };

    expect(hasPermission(user, "delete", "user", resource)).toBe(false);
  });

  it("always gives deny higher priority than allow", () => {
    const user = {
      id: "admin-1",
      roles: ["viewer", "admin"],
    };

    const resource = {
      ownerId: "user-1",
    };

    expect(hasPermission(user, "delete", "user", resource)).toBe(false);
  });
  it("denies an unknown role", () => {
    const user = {
      id: "user-1",
      roles: ["manager"],
    };

    const resource = {
      ownerId: "user-1",
    };

    expect(hasPermission(user, "read", "article", resource)).toBe(false);
  });
});
