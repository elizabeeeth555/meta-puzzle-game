// `npm test` の実体。Vitestを実行し、次の場合にfailさせる。
//  - Vitest自体が失敗（テスト失敗・0件・test.only 混入など）
//  - 実行されたテスト（passed）が0件（全件skip・todoのみを含む）
// テスト結果を握りつぶさない。
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "vitest-"));
const out = join(dir, "result.json");

try {
  const r = spawnSync(
    process.execPath,
    [
      "node_modules/vitest/vitest.mjs",
      "run",
      "--reporter=default",
      "--reporter=json",
      `--outputFile.json=${out}`,
    ],
    { stdio: "inherit" },
  );
  if (r.status !== 0) {
    console.error(`check failed: vitest exited with status ${r.status ?? r.signal}`);
    process.exit(r.status || 1);
  }
  const res = JSON.parse(readFileSync(out, "utf8"));
  if (!(res.numPassedTests > 0)) {
    console.error(
      `check failed: no tests passed (total=${res.numTotalTests}, passed=${res.numPassedTests}, pending=${res.numPendingTests}, todo=${res.numTodoTests})`,
    );
    process.exit(1);
  }
  if (res.numFailedTests > 0) {
    console.error(`check failed: ${res.numFailedTests} test(s) failed`);
    process.exit(1);
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
