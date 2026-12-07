import { describe, expect, it } from "vitest";
import { getAPIKey } from "../auth.js";

describe("getAPIKey", () => {
  it("returns null when the authorization header is missing", () => {
    expect(getAPIKey({})).toBeNull();
  });

  it("returns null when the authorization header has no API key", () => {
    expect(getAPIKey({ authorization: "ApiKey" })).toBeNull();
  });

  it("returns null when the authorization scheme is not ApiKey", () => {
    expect(getAPIKey({ authorization: "Bearer secret" })).toBeNull();
  });

  it("returns the API key from a valid authorization header", () => {
    expect(getAPIKey({ authorization: "ApiKey test-api-key" })).toBe(
      "test-api-key",
    );
  });
});
