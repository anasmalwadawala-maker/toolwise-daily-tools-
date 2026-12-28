---
name: performance-profiler
description: Investigate application performance, startup, rendering, memory, CPU, battery and network bottlenecks using reproducible measurements and profiling evidence. Use when an app feels slow, stutters, consumes excessive resources or regresses after a change.
---

# Performance Profiler

## Establish a baseline
1. Define the user-visible symptom and target device class.
2. Record build type, device, OS, workload, data size and measurement method.
3. Measure baseline before changing code; repeat runs to understand variance.
4. Profile the suspected subsystem instead of optimizing by intuition.

## Android focus
Inspect startup, main-thread work, frame timing/jank, recomposition, allocations, memory retention, image decoding, database queries, network calls and background work. Use appropriate Android Studio profilers, Macrobenchmark, Baseline Profiles and system traces when available.

## Optimization loop
1. Identify the measured bottleneck and likely cause.
2. Make one focused change.
3. Re-run the same workload and compare equivalent measurements.
4. Check correctness, battery/network trade-offs and device variability.
5. Add a benchmark or regression guard for important paths.

## Reporting
Provide baseline, after measurement, environment, sample count, variance and tool used. State when a metric is estimated or unavailable. Avoid unsupported percentage claims.

## Guardrails
Do not optimize away correctness, accessibility or maintainability. Do not upload user data or traces to external services without approval.
