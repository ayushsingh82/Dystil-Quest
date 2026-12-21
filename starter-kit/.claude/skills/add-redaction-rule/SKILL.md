---
name: add-redaction-rule
description: Use when a developer wants Dystil to hide a new kind of secret or personal data (an API key, token or ID format) before it is saved.
---

# Add a redaction rule to Dystil

## 1. Get the format
Ask for the prefix, allowed characters and length, plus a made-up example.
Never ask for, paste or commit a real secret.

## 2. Change BOTH rule lists
There are two separate `PII_PATTERNS` lists. A rule in only one leaves a gap.

| File | Cleans text with |
|---|---|
| `crates/dystil-redact/src/lib.rs` | `sanitize_text` |
| `crates/dystil-capture/src/pii_removal.rs` | `remove_pii` (accessibility events) |

Search both for the format first. If a rule already covers it, say so and stop.

## 3. Write the tests first
In each file, add two tests:
- the made-up secret becomes `[LABEL]`, checking the whole output string;
- look-alikes stay unchanged: the prefix alone, a too-short value, a normal sentence.

Build the made-up value in code (for example `format!("demo_{}", "A1b2".repeat(8))`)
so secret scanners do not flag it. Run the tests and see the new one FAIL.

## 4. Add the rule
Add `(Regex::new(r"\b<pattern>").unwrap(), "<LABEL>"),` beside similar keys.
- Be as narrow as the format allows. A broad rule destroys ordinary text.
- Rules run in list order, so put a specific prefix before a general one.

## 5. Check
```bash
cargo fmt
cargo test -p dystil-redact
cargo test -p dystil-capture pii_removal
cargo clippy -p dystil-redact -p dystil-capture --all-targets -- -W clippy::all
```

## 6. Report
Say which files changed, which tests ran and their results, and which checks you
skipped. Rules only match known formats, so do not claim that all secrets are hidden.
