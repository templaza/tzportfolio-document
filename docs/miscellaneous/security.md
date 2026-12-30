---
sidebar_position: 5
---

# Security

TZ Portfolio has a security policy (`SECURITY.md` in the [source repository](https://github.com/templaza/tz_portfolio)). Read it for the supported versions and the reporting process.

## Security advisories

| Advisory | Problem | Affected | Fixed in |
| --- | --- | --- | --- |
| [December 25, 2026](./security-update-december-2026.md) | Unauthenticated SQL injection in the Date view (high), cross-site scripting, missing permission checks and restricted articles shown in full | TZ Portfolio 4.0.0–5.1.1, TZ Portfolio+ 2.7.6 and older | TZ Portfolio 5.1.2, TZ Portfolio+ 2.7.7 |
| [CVE-2026-146801](./cve-2026-146801.md) | Unauthenticated SQL injection in the Portfolio and Search views (critical) | TZ Portfolio 4.0.0–4.1.2, TZ Portfolio+ 2.7.3 and older | TZ Portfolio 5.0.0, TZ Portfolio+ 2.7.5 |

TZ Portfolio 5.0 to 5.1.3 also include several security hardening changes in input handling, output escaping and access checks. Keep to the latest release.

## Report a vulnerability

Do not open a public issue or post in a public channel for a security problem. Report it privately as described in the [security policy](https://github.com/templaza/tz_portfolio/blob/main/SECURITY.md), so that it can be fixed before it is disclosed.

## Stay protected

- Keep TZ Portfolio, its add-ons and styles up to date (see [Updating](../getting-started/installation.md#updating)).
- Use a supported Joomla and PHP version (see [Technical Requirements](../getting-started/technical-requirements.md)).
- Take a backup before every update.
- Uninstall TZ Portfolio+ after you migrate to TZ Portfolio 5. Its views can be reached by URL even when no menu item uses them. Until you migrate, keep TZ Portfolio+ on its latest version (2.7.7 or newer): it gets security fixes only.
