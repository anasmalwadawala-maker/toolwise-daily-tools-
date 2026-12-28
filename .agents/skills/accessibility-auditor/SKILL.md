---
name: accessibility-auditor
description: Audit mobile and web interfaces for accessibility barriers and recommend testable improvements. Use when reviewing TalkBack, keyboard navigation, semantics, contrast, touch targets, text scaling, motion or inclusive interaction.
---

# Accessibility Auditor

## Audit sequence
1. Identify platform, framework, supported input methods and applicable accessibility standard or platform guidance.
2. Inspect semantic names, roles, state, descriptions, grouping and traversal order.
3. Test keyboard/focus navigation where supported and screen-reader announcements for primary journeys.
4. Check text and non-text contrast, color-only meaning, text resizing and layout under large font scales.
5. Check touch target size and spacing, gesture-only operations and alternatives for drag/pinch.
6. Review motion, flashing, animation controls and reduced-motion behavior.
7. Check forms, errors, validation announcements, captions and accessible media controls.
8. Prioritize barriers by severity and user impact; add regression tests where possible.

## Deliverables
List each issue with affected component, user impact, expected behavior, recommended fix and verification method. Separate automated scan findings from manual assistive-technology testing.

## Rules
Do not claim conformance based on automated scans alone. Do not assume semantic labels are correct without testing the actual screen-reader experience. Follow current platform documentation and project-specific requirements.
