import { describe, expect, it } from "vitest";
import { APP_TITLE } from "../src/title";

describe("APP_TITLE", () => {
  it("空でない文字列である", () => {
    expect(APP_TITLE.length).toBeGreaterThan(0);
  });
});
