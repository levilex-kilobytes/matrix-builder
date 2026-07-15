import { describe, expect, it } from "vitest";
import { hasPermission } from "../src/services/permissionService";

describe("Wildcard Rules", () => {
  it("allows every action on a resource when a wildcard is used", () => {
    const user = {
      roles: ["admin"],
    };

    expect(hasPermission(user, "read", "article")).toBe(true);
    expect(hasPermission(user, "update", "article")).toBe(true);
    expect(hasPermission(user, "publish", "article")).toBe(true);
    expect(hasPermission(user, "archive", "article")).toBe(true);
  });

  it("allows actions that are not explicitly listed", () => {
    const user = {
      roles: ["admin"],
    };

    expect(hasPermission(user, "approve", "article")).toBe(true);
  });

  it("allows wildcard and specific rules to exist together", () => {
    const user = {
      roles: ["admin", "viewer"],
    };

    expect(hasPermission(user, "read", "article")).toBe(true);
    expect(hasPermission(user, "publish", "article")).toBe(true);
  });
});
