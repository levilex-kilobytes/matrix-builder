import { describe, expect, it, vi } from "vitest";
import { authorize } from "../src/middleware/authorize";
import { Request, Response } from "express";

describe("Authorization Middleware", () => {
  it("allows a request with permission", () => {
    const req = {
      user: {
        id: "editor-1",
        roles: ["editor"],
      },
      resource: {
        ownerId: "editor-1",
      },
    } as unknown as Request;

    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    } as unknown as Response;

    const next = vi.fn();

    authorize("update", "article")(req, res, next);

    expect(next).toHaveBeenCalled();
  });

  it("returns 403 when permission is denied", () => {
    const req = {
      user: {
        id: "editor-1",
        roles: ["editor"],
      },
      resource: {
        ownerId: "editor-2",
      },
    } as unknown as Request;

    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    } as unknown as Response;

    const next = vi.fn();

    authorize("update", "article")(req, res, next);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(next).not.toHaveBeenCalled();
  });
});
