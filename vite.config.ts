import { defineConfig } from "vitest/config";

export default defineConfig({
  // itch.io へ静的配信するため、アセットは相対パスで参照する
  base: "./",
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    // テストが0件ならfail（Vitestの既定。明示して固定する）
    passWithNoTests: false,
    // test.only の混入をfailにする
    allowOnly: false,
  },
});
