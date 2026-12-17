# GitHub Branch Protection & Governance Guide

This document describes the recommended branch protection rules for `HAREGEWEYN-ATAKLT/TalentBridge`.

> **Important:** Branch protection rules are configured in GitHub Repository Settings by a repository administrator/owner. They are **not** automatically enforced by committing documentation.

## Recommended Rules

### `main` (Production / Release Branch)

- Require a pull request before merging
- Require at least **1** approval
- Dismiss stale pull request approvals when new commits are pushed
- Require conversation resolution before merging
- Require status checks to pass before merging (add the `ci` job after the first successful CI run on GitHub)
- Do not allow bypassing the above settings / restrict direct pushes
- Block force pushes
- Block branch deletion

### `dev` (Integration Branch)

- Require a pull request before merging
- Require at least **1** approval
- Require conversation resolution before merging
- Require status checks to pass before merging (add the `ci` job after the first successful CI run on GitHub)
- Block force pushes
- Block branch deletion

## How the Repository Owner Configures These Rules

1. Open the repository on GitHub: **Settings -> Branches -> Add branch ruleset** (or **Add classic branch protection rule**).
2. Create a rule for `main` with all settings listed above.
3. Create a rule for `dev` with all settings listed above.
4. Once `.github/workflows/ci.yml` has run at least once on GitHub, select the **CI** status check (`quality-and-test`) as a required check on both `main` and `dev`.
5. Update `.github/CODEOWNERS` with the team's actual GitHub `@usernames` before enabling **Require review from Code Owners**.
