/** Tests unsupported SecretRef surface policy matching and messages. */
import { describe, expect, it } from "vitest";
import { unsupportedSecretRefSurfacePolicy } from "./unsupported-surface-policy.js";

describe("unsupported SecretRef surface policy metadata", () => {
  it("exposes the canonical unsupported surface patterns", () => {
    expect(unsupportedSecretRefSurfacePolicy.listPatterns().toSorted()).toEqual(
      [
        "hooks.token",
        "hooks.gmail.pushToken",
        "hooks.mappings[].sessionKey",
        "auth-profiles.oauth.*",
      ].toSorted(),
    );
  });

  it("discovers concrete config candidates for unsupported mutable surfaces", () => {
    const candidates = unsupportedSecretRefSurfacePolicy.collectConfigCandidates({
      hooks: {
        token: { source: "env", provider: "default", id: "HOOK_TOKEN" },
        gmail: { pushToken: { source: "env", provider: "default", id: "GMAIL_PUSH" } },
        mappings: [{ sessionKey: { source: "env", provider: "default", id: "S0" } }],
      },
    });

    expect(candidates.map((candidate) => candidate.path).toSorted()).toEqual(
      ["hooks.token", "hooks.gmail.pushToken", "hooks.mappings.0.sessionKey"].toSorted(),
    );
  });
});
