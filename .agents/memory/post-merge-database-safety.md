---
name: Post-merge database safety
description: Why the automatic post-merge hook deliberately excludes database schema pushes.
---

The post-merge setup should remain limited to non-interactive dependency installation and application builds unless database reconciliation is explicitly designed and approved.

**Why:** Generic schema-push commands may apply destructive or environment-sensitive database changes automatically after an unrelated task merge.

**How to apply:** Add a migration step only when the project has a reviewed, non-destructive migration workflow that is safe to run unattended and repeatedly.