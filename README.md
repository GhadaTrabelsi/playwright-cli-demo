# PlaywrightCLIDemo

> **Author:** Ghada TRABELSI

A hands-on practice project for browser automation using **playwright-cli** — an interactive CLI tool that wraps the Playwright API. It lets you drive a real browser from the terminal, inspect the page via accessible snapshots, and auto-generate TypeScript test code as you go.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Installation](#installation)
3. [Project Structure](#project-structure)
4. [What is playwright-cli?](#what-is-playwright-cli)
5. [Core Concepts — Snapshots & Refs](#core-concepts--snapshots--refs)
6. [Command Reference](#command-reference)
   - [Open / Navigate](#open--navigate)
   - [Interact](#interact)
   - [Keyboard & Mouse](#keyboard--mouse)
   - [Save Artifacts](#save-artifacts)
   - [Tabs](#tabs)
   - [Storage](#storage)
   - [Network / Mocking](#network--mocking)
   - [DevTools](#devtools)
   - [Browser Sessions](#browser-sessions)
7. [Advanced Features](#advanced-features)
   - [Request Mocking](#request-mocking)
   - [Running Custom Playwright Code](#running-custom-playwright-code)
   - [Storage State (Auth Persistence)](#storage-state-auth-persistence)
   - [Tracing](#tracing)
   - [Video Recording](#video-recording)
8. [Test Generation Workflow](#test-generation-workflow)
9. [Running the Playwright Test Suite](#running-the-playwright-test-suite)
10. [Test Cases](#test-cases)
11. [Practice App](#practice-app)

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm v9+

---

## Installation

```bash
# Install project dependencies
npm install

# Install Playwright browsers
npx playwright install

# Install playwright-cli globally (for interactive sessions)
npm install -g @playwright/cli
```

> If the global binary is not found, prefix all commands with `npx`:
> ```bash
> npx playwright-cli open https://example.com
> ```

---

## Project Structure

```
PlaywrightCLIDemo/
├── tests/
│   ├── example.spec.ts              # Default Playwright sample test
│   └── tc003-cancel-booking.spec.ts # TC-003: Cancel a booking
├── .claude/
│   └── skills/
│       └── playwright-cli/
│           ├── SKILL.md             # playwright-cli skill definition
│           └── references/          # Deep-dive reference docs
├── playwright.config.ts             # Playwright configuration
└── package.json
```

---

## What is playwright-cli?

`playwright-cli` is an **interactive terminal tool** that:

- Opens a real browser (Chromium, Firefox, WebKit, Edge, Chrome)
- Lets you interact step-by-step with the browser from the command line
- Provides an **accessibility snapshot** of the page after every action (element refs, roles, text)
- **Auto-generates Playwright TypeScript code** for every action — paste it straight into your test file

It bridges the gap between manual exploration and automated tests.

---

## Core Concepts — Snapshots & Refs

After every command, playwright-cli prints a YAML snapshot of the page's accessibility tree. Each interactive element has a **ref** (e.g. `e15`, `e42`) you use to target it.

```
### Snapshot
- button "Sign In" [ref=e56] [cursor=pointer]
- textbox "Email" [ref=e52]
```

Use the ref in the next command:

```bash
playwright-cli fill e52 "user@example.com"
playwright-cli click e56
```

Snapshots are also saved as `.yaml` files in `.playwright-cli/` for later inspection.

---

## Command Reference

### Open / Navigate

```bash
playwright-cli open                          # Open a blank browser
playwright-cli open https://example.com      # Open and navigate immediately
playwright-cli goto https://example.com      # Navigate current tab
playwright-cli go-back                       # Browser back
playwright-cli go-forward                    # Browser forward
playwright-cli reload                        # Reload current page
playwright-cli close                         # Close the browser
```

### Interact

```bash
playwright-cli snapshot                      # Take accessibility snapshot
playwright-cli snapshot --filename=step.yaml # Save snapshot with a specific name
playwright-cli click e15                     # Click element by ref
playwright-cli dblclick e7                   # Double-click
playwright-cli fill e5 "hello"              # Clear and type into input
playwright-cli type "search query"           # Type into focused element
playwright-cli hover e4                      # Hover over element
playwright-cli select e9 "option-value"      # Select dropdown option
playwright-cli check e12                     # Check a checkbox
playwright-cli uncheck e12                   # Uncheck a checkbox
playwright-cli drag e2 e8                    # Drag from e2 to e8
playwright-cli upload ./file.pdf             # Upload a file
playwright-cli eval "document.title"         # Evaluate JS expression
playwright-cli eval "el => el.textContent" e5  # Evaluate JS on element
playwright-cli dialog-accept                 # Accept a browser dialog
playwright-cli dialog-accept "Yes"           # Accept with text
playwright-cli dialog-dismiss                # Dismiss a browser dialog
playwright-cli resize 1920 1080              # Resize viewport
```

### Keyboard & Mouse

```bash
playwright-cli press Enter                   # Press a key
playwright-cli press ArrowDown
playwright-cli keydown Shift                 # Hold a key
playwright-cli keyup Shift                   # Release a key

playwright-cli mousemove 150 300             # Move mouse to coordinates
playwright-cli mousedown                     # Left mouse button down
playwright-cli mousedown right               # Right mouse button down
playwright-cli mouseup                       # Mouse button up
playwright-cli mousewheel 0 100              # Scroll wheel
```

### Save Artifacts

```bash
playwright-cli screenshot                    # Screenshot full viewport
playwright-cli screenshot e5                 # Screenshot a specific element
playwright-cli screenshot --filename=out.png # Save with custom name
playwright-cli pdf --filename=page.pdf       # Export page as PDF
```

### Tabs

```bash
playwright-cli tab-list                      # List all open tabs
playwright-cli tab-new                       # Open a new blank tab
playwright-cli tab-new https://example.com   # Open a new tab at URL
playwright-cli tab-close                     # Close current tab
playwright-cli tab-close 2                   # Close tab by index
playwright-cli tab-select 0                  # Switch to tab by index
```

### Storage

```bash
# Full browser state
playwright-cli state-save                    # Save cookies + localStorage to file
playwright-cli state-save auth.json          # Save to named file
playwright-cli state-load auth.json          # Restore from file

# Cookies
playwright-cli cookie-list                   # List all cookies
playwright-cli cookie-list --domain=example.com
playwright-cli cookie-get session_id
playwright-cli cookie-set session_id abc123
playwright-cli cookie-set session_id abc123 --domain=example.com --httpOnly --secure
playwright-cli cookie-delete session_id
playwright-cli cookie-clear                  # Clear all cookies

# LocalStorage
playwright-cli localstorage-list
playwright-cli localstorage-get theme
playwright-cli localstorage-set theme dark
playwright-cli localstorage-delete theme
playwright-cli localstorage-clear

# SessionStorage
playwright-cli sessionstorage-list
playwright-cli sessionstorage-get step
playwright-cli sessionstorage-set step 3
playwright-cli sessionstorage-delete step
playwright-cli sessionstorage-clear
```

### Network / Mocking

```bash
playwright-cli route "**/*.jpg" --status=404                         # Block images
playwright-cli route "**/api/users" --body='[{"id":1}]'             # Mock JSON response
playwright-cli route "**/api/data" --body='{"ok":true}' \
  --header="X-Custom: value"                                         # Mock with custom header
playwright-cli route-list                                            # List active routes
playwright-cli unroute "**/*.jpg"                                    # Remove a specific route
playwright-cli unroute                                               # Remove all routes
```

**URL pattern syntax:**

| Pattern | Matches |
|---|---|
| `**/api/users` | Exact path |
| `**/api/*/details` | Wildcard in path segment |
| `**/*.{png,jpg}` | File extensions |
| `**/search?q=*` | Query parameters |

### DevTools

```bash
playwright-cli console                       # Print console messages
playwright-cli console warning               # Filter by log level
playwright-cli network                       # Print network request log
playwright-cli tracing-start                 # Begin trace recording
playwright-cli tracing-stop                  # Stop and save trace
playwright-cli video-start                   # Begin video recording
playwright-cli video-stop recording.webm     # Stop and save video
```

### Browser Sessions

Run multiple isolated browser contexts simultaneously using the `-s` flag:

```bash
playwright-cli -s=user1 open https://example.com/login
playwright-cli -s=user2 open https://example.com/login

playwright-cli -s=user1 fill e52 "alice@example.com"
playwright-cli -s=user2 fill e52 "bob@example.com"

playwright-cli list                          # List all active sessions
playwright-cli close-all                     # Close all sessions
playwright-cli kill-all                      # Force-kill all browser processes
playwright-cli -s=user1 delete-data          # Delete session profile data
```

Each session has independent cookies, localStorage, sessionStorage, cache, and history.

Set a default session name via environment variable:

```bash
$env:PLAYWRIGHT_CLI_SESSION = "mysession"    # PowerShell
export PLAYWRIGHT_CLI_SESSION="mysession"    # Bash
```

**Browser selection:**

```bash
playwright-cli open --browser=chrome
playwright-cli open --browser=firefox
playwright-cli open --browser=webkit
playwright-cli open --browser=msedge
playwright-cli open --persistent            # Keep profile between sessions
playwright-cli open --profile=C:\profiles\myprofile
```

---

## Advanced Features

### Request Mocking

For conditional responses or modifying real API responses use `run-code`:

```bash
# Conditional mock based on request body
playwright-cli run-code "async page => {
  await page.route('**/api/login', route => {
    const body = route.request().postDataJSON();
    if (body.username === 'admin') {
      route.fulfill({ body: JSON.stringify({ token: 'mock-token' }) });
    } else {
      route.fulfill({ status: 401, body: JSON.stringify({ error: 'Invalid' }) });
    }
  });
}"
```

### Running Custom Playwright Code

Full Playwright API access via `run-code`:

```bash
# Grant geolocation
playwright-cli run-code "async page => {
  await page.context().grantPermissions(['geolocation']);
  await page.context().setGeolocation({ latitude: 48.8566, longitude: 2.3522 });
}"

# Emulate dark mode
playwright-cli run-code "async page => {
  await page.emulateMedia({ colorScheme: 'dark' });
}"
```

### Storage State (Auth Persistence)

Login once, reuse across sessions — avoids repeating the login flow:

```bash
# 1. Login interactively
playwright-cli open https://app.example.com/login
playwright-cli fill e1 "user@example.com"
playwright-cli fill e2 "password"
playwright-cli click e3

# 2. Save authenticated state
playwright-cli state-save auth.json

# 3. Next session — skip login
playwright-cli open https://app.example.com
playwright-cli state-load auth.json
playwright-cli reload
```

In Playwright tests, pass `storageState` to the test project in `playwright.config.ts`.

### Tracing

Traces capture DOM snapshots, screenshots, network traffic, and console logs at every step — viewable in the Playwright Trace Viewer.

```bash
playwright-cli tracing-start
playwright-cli goto https://example.com
playwright-cli click e1
playwright-cli tracing-stop
# Opens: npx playwright show-trace traces/trace-<timestamp>.trace
```

| Captured Data | Details |
|---|---|
| Actions | Clicks, fills, navigations, keyboard |
| DOM | Full snapshot before/after each action |
| Screenshots | Visual state per step |
| Network | Requests, responses, headers, timing |
| Console | All log/warn/error messages |

### Video Recording

```bash
playwright-cli video-start
playwright-cli goto https://example.com
playwright-cli click e1
playwright-cli video-stop my-session.webm    # Saves as WebM (VP8/VP9)
```

| | Video | Tracing |
|---|---|---|
| Output | `.webm` file | Trace Viewer |
| Best for | Demos, documentation | Debugging, analysis |

---

## Test Generation Workflow

Every `playwright-cli` command prints the equivalent Playwright TypeScript code. Collect them into a `.spec.ts` file:

```bash
playwright-cli open https://example.com/login
playwright-cli fill e52 "user@example.com"
# → await page.getByRole('textbox', { name: 'Email' }).fill('user@example.com');

playwright-cli click e56
# → await page.getByRole('button', { name: 'Sign In' }).click();
```

Resulting test:

```typescript
import { test, expect } from '@playwright/test';

test('login flow', async ({ page }) => {
  await page.goto('https://example.com/login');
  await page.getByRole('textbox', { name: 'Email' }).fill('user@example.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('password123');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page).toHaveURL(/.*dashboard/);
});
```

---

## Running the Playwright Test Suite

```bash
# Run all tests
npx playwright test

# Run a specific file
npx playwright test tests/tc003-cancel-booking.spec.ts

# Run headed (visible browser)
npx playwright test --headed

# Run on a specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox

# Open HTML report after run
npx playwright show-report

# Open Trace Viewer
npx playwright show-trace traces/trace.zip
```

---

## Test Cases

### TC-003 — Cancel a single booking from the detail page

**File:** [tests/tc003-cancel-booking.spec.ts](tests/tc003-cancel-booking.spec.ts)

| | |
|---|---|
| **URL** | `https://eventhub.rahulshettyacademy.com` |
| **Precondition** | User logged in, at least one confirmed booking exists |

**Steps:**
1. Navigate to `/bookings/:id`
2. Click **Cancel Booking**
3. Confirm dialog — click **Yes, cancel it**

**Expected results:**
- Toast "Booking cancelled successfully" appears
- User is redirected to `/bookings`
- Cancelled booking no longer appears in the list

```bash
npx playwright test tests/tc003-cancel-booking.spec.ts --headed --project=chromium
```

---

## Practice App

All tests target **EventHub** — a production-grade QA practice sandbox by [Rahul Shetty Academy](https://rahulshettyacademy.com).

| Resource | URL |
|---|---|
| App | https://eventhub.rahulshettyacademy.com |
| Swagger API Docs | https://api.eventhub.rahulshettyacademy.com/api/docs |
