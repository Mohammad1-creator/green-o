import { describe, expect, it } from "vitest";

import {
  APP_PERMISSIONS,
  can,
  PERMISSION_INFO,
  permissionsForRole,
} from "@/lib/auth/permissions";
import { APP_ROLES } from "@/lib/auth/roles";

describe("per-user permissions", () => {
  it("the developer holds every permission without grants", () => {
    for (const permission of APP_PERMISSIONS) {
      expect(can({ role: "developer", permissions: [] }, permission)).toBe(
        true,
      );
    }
  });

  it("a new general manager holds nothing until granted", () => {
    const gm = { role: "general_manager" as const, permissions: [] };
    expect(APP_PERMISSIONS.some((p) => can(gm, p))).toBe(false);
    expect(can({ ...gm, permissions: ["audit"] }, "audit")).toBe(true);
  });

  it("a grant the role does not allow does not count", () => {
    expect(
      can({ role: "general_manager", permissions: ["repairs"] }, "repairs"),
    ).toBe(false);
    expect(can({ role: "employee", permissions: ["tasks"] }, "tasks")).toBe(
      false,
    );
  });

  it("every role a permission names exists, and employees need none", () => {
    for (const permission of APP_PERMISSIONS) {
      for (const role of PERMISSION_INFO[permission].roles) {
        expect(APP_ROLES).toContain(role);
      }
    }
    expect(permissionsForRole("employee")).toEqual([]);
    expect(permissionsForRole("hse_supervisor")).toEqual(["record_violations"]);
    expect(permissionsForRole("developer")).toEqual([...APP_PERMISSIONS]);
  });
});
