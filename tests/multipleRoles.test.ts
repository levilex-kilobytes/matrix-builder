import { describe, expect, it } from "vitest";
import { hasPermission } from "../src/services/permissionService";

describe("Permission Decision Engine", () => {
  it("allows a user whose role grants the permission", () => {
    const user = {
      roles: ["viewer"],
    };

    expect(hasPermission(user, "read", "article")).toBe(true);
  });

  it("denies a user with no matching permission", () => {
    const user = {
      roles: ["viewer"],
    };

    expect(hasPermission(user, "delete", "article")).toBe(false);
  });

  it("denies a user with no roles", () => {
    const user = {
      roles: [],
    };

    expect(hasPermission(user, "read", "article")).toBe(false);
  });

  it("allows a user with multiple roles when one role grants permission", () => {
    const user = {
      roles: ["viewer", "editor"],
    };

    expect(hasPermission(user, "update", "article")).toBe(true);
  });

  it("returns the same result regardless of role order", () => {
    const firstUser = {
      roles: ["viewer", "editor"],
    };

    const secondUser = {
      roles: ["editor", "viewer"],
    };

    expect(hasPermission(firstUser, "update", "article")).toBe(
      hasPermission(secondUser, "update", "article"),
    );
  });

  it("denies an unknown resource", () => {
    const user = {
      roles: ["viewer"],
    };

    expect(hasPermission(user, "read", "invoice")).toBe(false);
  });

  it("denies an unknown action", () => {
    const user = {
      roles: ["viewer"],
    };

    expect(hasPermission(user, "publish", "article")).toBe(false);
  });
});
