import { test, expect, type Page, type TestInfo } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "fs";
import path from "path";

const REPORT_DIR = path.join(process.cwd(), "test-results", "accessibility");
const REPORT_FILE = path.join(REPORT_DIR, "accessibility-report.md");
type FocusSnapshot = {
  className: string | null;
  tagName: string | null;
};

type FocusOutlineSnapshot = {
  outlineStyle: string;
  boxShadow: string;
  borderColor: string;
} | null;

// Ensure report directory exists
if (!fs.existsSync(REPORT_DIR)) {
  fs.mkdirSync(REPORT_DIR, { recursive: true });
}

// Helper to append to report
const appendReport = (text: string) => {
  try {
    fs.appendFileSync(REPORT_FILE, text);
  } catch (err) {
    console.error("Failed to write to report file:", err);
  }
};

// Initialize report file
test.beforeAll(async () => {
  // Only write header if file is empty or new run
  // But since tests run in parallel/workers, we need to be careful.
  // We'll just append.
  if (!fs.existsSync(REPORT_FILE)) {
    fs.writeFileSync(REPORT_FILE, "# Accessibility Audit Report\n\n");
    appendReport(`Date: ${new Date().toLocaleString()}\n\n`);
  }
});

async function runAxe(page: Page, testInfo: TestInfo, contextName: string) {
  const accessibilityScanResults = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();

  await testInfo.attach(`${contextName} axe results`, {
    body: Buffer.from(JSON.stringify(accessibilityScanResults, null, 2)),
    contentType: "application/json",
  });

  const violations = accessibilityScanResults.violations;

  let reportContent = `## Context: ${contextName}\n`;
  reportContent += `URL: ${page.url()}\n`;
  reportContent += `Violations: ${violations.length}\n\n`;

  if (violations.length > 0) {
    reportContent += "| ID | Impact | Description | Help URL |\n";
    reportContent += "|---|---|---|---|\n";
    violations.forEach((violation) => {
      reportContent += `| ${violation.id} | ${violation.impact} | ${violation.description} | [Link](${violation.helpUrl}) |\n`;
    });
    reportContent += "\n";

    // Detailed nodes
    reportContent += "<details><summary>Detailed Nodes</summary>\n\n";
    violations.forEach((violation) => {
      reportContent += `### ${violation.id}\n`;
      violation.nodes.forEach((node) => {
        reportContent += `- Target: \`${node.target}\`\n`;
        reportContent += `  - Failure Summary: ${node.failureSummary}\n`;
      });
    });
    reportContent += "</details>\n\n";
  } else {
    reportContent += "✅ No violations found.\n\n";
  }

  appendReport(reportContent);

  return violations;
}

test("accessibility check - home (default/dark)", async ({ page }, testInfo) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");

  // Inject axe-core and run
  const violations = await runAxe(page, testInfo, "Home Page (Default Theme)");

  expect(violations, "Home page default theme should have zero axe violations").toHaveLength(0);
});

test("accessibility check - home (light)", async ({ page }, testInfo) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");

  // Toggle theme
  // We need to wait for the button to be interactive
  const themeToggle = page.locator('button[aria-label*="Switch to"]');
  await expect(themeToggle, "Theme toggle button should be visible").toBeVisible();
  await themeToggle.click();
  // Allow transition
  await page.waitForTimeout(1000);

  const violations = await runAxe(page, testInfo, "Home Page (Light Theme)");

  expect(violations, "Home page light theme should have zero axe violations").toHaveLength(0);
});

test("accessibility check - resume", async ({ page }, testInfo) => {
  await page.goto("/resume");
  await page.waitForLoadState("networkidle");

  const violations = await runAxe(page, testInfo, "Resume Page");

  expect(violations, "Resume page should have zero axe violations").toHaveLength(0);
});

test("keyboard navigation - focus visible", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");

  appendReport(`## Keyboard Navigation Check\n`);

  // Tab through interactive elements
  await page.keyboard.press("Tab");

  // Check if body has skip link as first tabbable
  // Usually skip links are the first tabbable element
  const focused = await page.evaluate<FocusSnapshot>(() => ({
    className:
      typeof document.activeElement?.className === "string"
        ? document.activeElement.className
        : null,
    tagName: document.activeElement?.tagName ?? null,
  }));

  appendReport(`Initial focus: \`${focused.tagName}.${focused.className}\`\n\n`);

  const skipLink = page.locator(".skip-link");
  if ((await skipLink.count()) > 0) {
    appendReport(`- ✅ Skip link found in DOM\n`);

    // Check if it is focused
    const isSkipLinkFocused = await page.evaluate(() => {
      return document.activeElement?.classList.contains("skip-link");
    });

    if (isSkipLinkFocused) {
      appendReport(`- ✅ Skip link receives focus first\n`);
    } else {
      appendReport(`- ⚠️ Skip link did NOT receive focus first (check tab order)\n`);
    }
  } else {
    appendReport(`- ❌ Skip link NOT found\n`);
  }

  // Verify focus styles are applied (visual regression or computed style check)
  // This is hard to automate perfectly without visual snapshots, but we can check if outline is present on focused element
  const outlineStyle = await page.evaluate<FocusOutlineSnapshot>(() => {
    const el = document.activeElement;
    if (!el) return null;
    const style = window.getComputedStyle(el);
    return {
      outlineStyle: style.outlineStyle,
      boxShadow: style.boxShadow,
      borderColor: style.borderColor,
    };
  });

  appendReport(`Focus styles detected: ${JSON.stringify(outlineStyle)}\n\n`);
});
