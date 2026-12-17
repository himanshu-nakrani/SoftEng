import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";

describe("monitor:routes", () => {
  const pagesUrl = "https://himanshu-nakrani.github.io/SoftEng";

  it.each([
    { label: "unset", baseUrl: undefined, expected: pagesUrl },
    { label: "empty", baseUrl: "", expected: pagesUrl },
    { label: "set", baseUrl: "http://localhost:4173/", expected: "http://localhost:4173" },
  ])("uses $expected when BASE_URL is $label", ({ baseUrl, expected }) => {
    const output = execFileSync(
      process.execPath,
      [
        "--import",
        "tsx",
        "--input-type=module",
        "--eval",
        `
          globalThis.fetch = async (url) => {
            new URL(url);
            return new Response(
              "learning journal Save reflection Can explain it Every prediction, in one deck Import Export counter++ read counter",
            );
          };
          await import("./scripts/check-live-routes.mts");
        `,
      ],
      { encoding: "utf8", env: { ...process.env, BASE_URL: baseUrl } },
    );

    expect(output).toContain(`"baseUrl": "${expected}"`);
    expect(output).toContain('"failedChecks": 0');
  });
});
