import { describe, it, expect } from "vitest";
import { validateMatrix } from "../src/validators/matrixValidator";
import { matrix } from "../src/config/matrix";

describe("Matrix Validator", () => {
  it("accepts a valid permission matrix", () => {
    expect(() => validateMatrix(matrix)).not.toThrow();
  });

  it("throws an error when allow is not an array", () => {
    const invalidMatrix = {
      admin: {
        allow: "read",
      },
    };

    expect(() => validateMatrix(invalidMatrix as any)).toThrow();
  });

  it("throws an error when a resource is missing", () => {
    const invalidMatrix = {
      admin: {
        allow: [
          {
            resource: "",
            actions: ["read"],
          },
        ],
      },
    };

    expect(() => validateMatrix(invalidMatrix as any)).toThrow();
  });

  it("throws an error when actions is not an array", () => {
    const invalidMatrix = {
      admin: {
        allow: [
          {
            resource: "article",
            actions: "read",
          },
        ],
      },
    };

    expect(() => validateMatrix(invalidMatrix as any)).toThrow();
  });

  it("throws an error when actions is empty", () => {
    const invalidMatrix = {
      admin: {
        allow: [
          {
            resource: "article",
            actions: [],
          },
        ],
      },
    };

    expect(() => validateMatrix(invalidMatrix as any)).toThrow();
  });
});
