import { describe, expect, it } from "vitest";
import { hasPermission } from "../src/services/permissionService";

describe("Deny Rules", () => {
  it("denies an action even when another rule allows it", () => {
    const user = {
      roles: ["admin"],
    };

    expect(hasPermission(user, "delete", "user")).toBe(false);
  });

  it("denies an action even when a wildcard allows it", () => {
    const user = {
      roles: ["admin"],
    };

    expect(hasPermission(user, "delete", "user")).toBe(false);
  });

  it("denies access when the allow and deny come from different roles", () => {
    const user = {
      roles: ["admin", "viewer"],
    };

    expect(hasPermission(user, "delete", "user")).toBe(false);
  });

  it("always gives deny higher priority than allow", () => {
    const user = {
      roles: ["viewer", "admin"],
    };

    expect(hasPermission(user, "delete", "user")).toBe(false);
  });
});
