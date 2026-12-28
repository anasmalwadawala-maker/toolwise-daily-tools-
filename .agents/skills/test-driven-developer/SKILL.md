---
name: test-driven-developer
description: Implement software changes using a practical red-green-refactor loop and regression-first tests. Use for bug fixes, new behavior, refactoring and any change where correctness can be expressed as executable tests.
---

# Test-Driven Developer

## TDD loop
1. Define the smallest observable behavior and its edge cases.
2. Inspect existing test conventions and locate the narrowest appropriate test layer.
3. Add a focused test that expresses the expected behavior and confirm it fails for the intended reason.
4. Implement the smallest change that makes the test pass.
5. Refactor without changing behavior; keep tests green.
6. Add boundary, invalid-input, failure and interruption tests proportional to risk.
7. Run the targeted test, related suite, static checks and build.
8. Review coverage gaps and ensure the test would catch the original regression.

## Test design
- Prefer deterministic tests with controlled clocks, dispatchers, fakes and fixtures.
- Assert externally observable behavior rather than private implementation details.
- Keep tests independent, readable and fast.
- For async code, test cancellation, timeout, retry and race behavior.
- For UI, assert semantics and user-visible state, not fragile layout internals unless layout is the requirement.

## Reporting
List test names, commands and exact outcomes. Distinguish tests added, tests executed and tests skipped. Explain any environment-dependent gap.

## Guardrails
Never delete, weaken, skip or loosen a meaningful test just to obtain a green result. Do not fabricate a red-before/green-after result if the baseline was not run.
