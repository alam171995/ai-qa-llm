# Test Plan: SauceDemo Login

**Target:** https://www.saucedemo.com
**Seed:** tests/seed.spec.js
**Date:** 2026-12-03

## Overview
Validate successful login, account lockout, required-field validation, and rejection of invalid credentials on the SauceDemo login page. Each scenario starts from a fresh login page and checks the resulting inventory view or visible error.

## Preconditions
- The SauceDemo login page is reachable at the target URL.
- Each scenario starts logged out on a fresh login page.
- Use `secret_sauce` as the password wherever a password is required.

## Scenarios

### Scenario 1.1 — Successful login with standard_user
- **Priority:** P0
- **Tags:** @smoke @critical
- **Preconditions:** Open the login page in a logged-out session.
- **Steps:**
  1. Enter `standard_user` in the Username field — expected: the username is entered.
  2. Enter `secret_sauce` in the Password field — expected: the password is entered.
  3. Select Login — expected: the inventory page opens.
- **Assertions:**
  - The inventory page displays the Products title.
  - The URL is the inventory page (`/inventory.html`).
- **Edge cases considered:**
  - Starting with a fresh session avoids an existing authenticated state masking the login result.

### Scenario 1.2 — Locked account is rejected
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** Open the login page in a logged-out session.
- **Steps:**
  1. Enter `locked_out_user` in the Username field — expected: the username is entered.
  2. Enter `secret_sauce` in the Password field — expected: the password is entered.
  3. Select Login — expected: login is rejected and an account lockout message appears.
- **Assertions:**
  - The visible error says, “Epic sadface: Sorry, this user has been locked out.”
  - The inventory page does not open.
- **Edge cases considered:**
  - The correct password should not allow a locked account to authenticate.

### Scenario 2.1 — Empty username is rejected
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** Open the login page in a logged-out session.
- **Steps:**
  1. Leave the Username field empty.
  2. Enter `secret_sauce` in the Password field.
  3. Select Login — expected: a required-username error appears.
- **Assertions:**
  - The visible error says, “Epic sadface: Username is required.”
  - The inventory page does not open.
- **Edge cases considered:**
  - Confirm the empty username is rejected even when a password is provided.

### Scenario 2.2 — Empty password is rejected
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** Open the login page in a logged-out session.
- **Steps:**
  1. Enter `standard_user` in the Username field.
  2. Leave the Password field empty.
  3. Select Login — expected: a required-password error appears.
- **Assertions:**
  - The visible error says, “Epic sadface: Password is required.”
  - The inventory page does not open.
- **Edge cases considered:**
  - Confirm the empty password is rejected when a valid username is provided.

### Scenario 2.3 — Invalid credentials are rejected
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** Open the login page in a logged-out session.
- **Steps:**
  1. Enter `invalid_user` in the Username field.
  2. Enter `secret_sauce` in the Password field.
  3. Select Login — expected: login is rejected with a credential error.
- **Assertions:**
  - The visible error says, “Epic sadface: Username and password do not match any user in this service.”
  - The inventory page does not open.
- **Edge cases considered:**
  - Use an unknown username with the supplied password to verify rejection of invalid credentials.

## Not covered (and why)
- Other SauceDemo accounts and password combinations are outside the requested login scenarios.
- Logout and authenticated inventory behavior are outside the scope of login validation.
