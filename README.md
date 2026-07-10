# Ripple Demo Repo

Fresh test repository for **Ripple Enterprise Gate** end-to-end testing.

## Repository Structure

```
src/
  utils.ts      ← LOW RISK    — safe to edit with declared intent
  auth.ts       ← HIGH RISK   — must declare intent before editing
  payments.ts   ← CRITICAL    — requires human approval before editing
```

## Test Scenarios

### Scenario 1 — Clean Merge (No Rogue Edit)
Branch: `test/clean-merge`
Expected: Ripple check passes. Merge button green.

### Scenario 2 — Rogue Edit (Block)
Branch: `test/rogue-edit`
Expected: Ripple check fails. Merge button blocked.

### Scenario 3 — Widened Boundary (Unblock)
Branch: `test/rogue-edit` (continued)
Expected: After widening intent and committing, Ripple check passes. Merge button green.
