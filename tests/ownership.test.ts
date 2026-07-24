import { describe, expect, it } from "vitest";
import { hasPermission } from "../src/services/permissionService";

describe("Ownership Rules", () => {
  it("allows a user to update their own resource", () => {
    const user = {
      id: "editor-1",
      roles: ["editor"],
    };

    const resource = {
      ownerId: "editor-1",
    };

    expect(hasPermission(user, "update", "article", resource)).toBe(true);
  });

  it("denies a user from updating someone else's resource", () => {
    const user = {
      id: "editor-1",
      roles: ["editor"],
    };

    const resource = {
      ownerId: "editor-2",
    };

    expect(hasPermission(user, "update", "article", resource)).toBe(false);
  });

  it("allows read permission regardless of ownership", () => {
    const user = {
      id: "editor-1",
      roles: ["editor"],
    };

    const resource = {
      ownerId: "editor-2",
    };

    expect(hasPermission(user, "read", "article", resource)).toBe(true);
  });

  it("denies a user with no roles", () => {
    const user = {
      id: "editor-1",
      roles: [],
    };

    const resource = {
      ownerId: "editor-1",
    };

    expect(hasPermission(user, "update", "article", resource)).toBe(false);
  });
  it("denies a user with an unknown role from updating their own resource", () => {
    const user = {
      id: "user-1",
      roles: ["manager"],
    };

    const resource = {
      ownerId: "user-1",
    };

    expect(hasPermission(user, "update", "article", resource)).toBe(false);
  });
});
