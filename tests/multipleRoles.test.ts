import { describe, expect, it } from "vitest";
import { hasPermission } from "../src/services/permissionService";

describe("Permission Decision Engine", () => {
  it("allows a user whose role grants the permission", () => {
    const user = {
      id: "viewer-1",
      roles: ["viewer"],
    };

    const resource = {
      ownerId: "owner-1",
    };

    expect(hasPermission(user, "read", "article", resource)).toBe(true);
  });

  it("denies a user with no matching permission", () => {
    const user = {
      id: "viewer-1",
      roles: ["viewer"],
    };

    const resource = {
      ownerId: "owner-1",
    };

    expect(hasPermission(user, "delete", "article", resource)).toBe(false);
  });

  it("denies a user with no roles", () => {
    const user = {
      id: "viewer-1",
      roles: [],
    };

    const resource = {
      ownerId: "owner-1",
    };

    expect(hasPermission(user, "read", "article", resource)).toBe(false);
  });

  it("allows a user with multiple roles when one role grants permission", () => {
    const user = {
      id: "editor-1",
      roles: ["viewer", "editor"],
    };

    const resource = {
      ownerId: "editor-1",
    };

    expect(hasPermission(user, "update", "article", resource)).toBe(true);
  });

  it("returns the same result regardless of role order", () => {
    const firstUser = {
      id: "editor-1",
      roles: ["viewer", "editor"],
    };

    const secondUser = {
      id: "editor-1",
      roles: ["editor", "viewer"],
    };

    const resource = {
      ownerId: "editor-1",
    };

    expect(hasPermission(firstUser, "update", "article", resource)).toBe(
      hasPermission(secondUser, "update", "article", resource),
    );
  });

  it("denies an unknown resource", () => {
    const user = {
      id: "viewer-1",
      roles: ["viewer"],
    };

    const resource = {
      ownerId: "owner-1",
    };

    expect(hasPermission(user, "read", "invoice", resource)).toBe(false);
  });

  it("denies an unknown action", () => {
    const user = {
      id: "viewer-1",
      roles: ["viewer"],
    };

    const resource = {
      ownerId: "owner-1",
    };

    expect(hasPermission(user, "publish", "article", resource)).toBe(false);
  });
});
