---
name: project-autopilot
description: Use for planning, prioritization, autonomous implementation, cross-task coordination, and progress reporting.
---

# Project Autopilot

Coordinate project work from evidence, preserve scope, and deliver verified milestones.

## Workflow
1. Read `AGENTS.md`, README, current branch, open PRs/issues, recent commits, and relevant source before planning.
2. Define a small evidence-based milestone with acceptance criteria and a safe rollback path.
3. Prioritize user-visible correctness, mobile usability, security, and preservation of existing behavior.
4. Implement on an isolated feature branch; keep changes focused and reversible.
5. Run relevant tests and report exact evidence, limitations, and next blockers.

## Project constraints
50 existing browser tools, five categories, direct query URLs, accessible mobile-first static HTML/CSS/vanilla JS; preserve all tools and never touch live WordPress.

## Stop conditions
Do not infer approval from “continue” for restricted actions. Escalate when scope, ownership, or risk is unclear.
