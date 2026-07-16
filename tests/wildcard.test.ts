import { describe, expect, it } from "vitest";
import { hasPermission } from "../src/services/permissionService";

describe("Wildcard Rules", () => {
  it("allows every action on a resource when a wildcard is used", () => {
    const user = {
      id: "admin-1",
      roles: ["admin"],
    };

    const resource = {
      ownerId: "user-1",
    };

    expect(hasPermission(user, "read", "article", resource)).toBe(true);
    expect(hasPermission(user, "update", "article", resource)).toBe(true);
    expect(hasPermission(user, "publish", "article", resource)).toBe(true);
    expect(hasPermission(user, "archive", "article", resource)).toBe(true);
  });

  it("allows actions that are not explicitly listed", () => {
    const user = {
      id: "admin-1",
      roles: ["admin"],
    };

    const resource = {
      ownerId: "user-1",
    };

    expect(hasPermission(user, "approve", "article", resource)).toBe(true);
  });

  it("allows wildcard and specific rules to exist together", () => {
    const user = {
      id: "admin-1",
      roles: ["admin", "viewer"],
    };

    const resource = {
      ownerId: "user-1",
    };

    expect(hasPermission(user, "read", "article", resource)).toBe(true);
    expect(hasPermission(user, "publish", "article", resource)).toBe(true);
  });
  it("allows wildcard actions on another resource", () => {
    const user = {
      id: "admin-1",
      roles: ["admin"],
    };

    const resource = {
      ownerId: "user-1",
    };

    expect(hasPermission(user, "create", "user", resource)).toBe(true);
  });

  it("denies wildcard access when an explicit deny exists", () => {
    const user = {
      id: "admin-1",
      roles: ["admin"],
    };

    const resource = {
      ownerId: "user-1",
    };

    expect(hasPermission(user, "delete", "user", resource)).toBe(false);
  });
});
