---
description: Use an explicit ask, plan, execute workflow for a development request
---

Use this workflow for the task: $ARGUMENTS

## Ask and inspect

Inspect repository instructions, relevant source and tests, project versions, and existing conventions. Classify the task as a new application or a change to an existing application. Ask concise questions only when a missing decision materially affects requirements, security, compatibility, or data safety. Otherwise state reasonable assumptions and proceed.

## Plan

Give a brief sequence of implementation steps, list the likely files/layers affected, and name the checks to run. Keep the plan proportional to the task.

## Execute

Implement the requested change in small, coherent edits. Preserve existing behavior and contracts. Add/update focused tests and docs when appropriate. Do not stop at the plan when implementation was requested.

## Verify and report

Run checks supported by the repository and report exact commands and outcomes. State what could not be verified and why. Never claim unrun checks passed. Do not perform destructive migrations, production actions, or deployments without explicit authorization.
