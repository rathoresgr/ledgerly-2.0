# SPEC-001 vs. this web MVP

Status: done / partial / desktop-only.

| Spec requirement | Web MVP | Notes |
|---|---|---|
| Local processing, no telemetry, no cloud | done | No network calls; CSP `connect-src 'none'`; self-check in the Security panel. |
| Deterministic, auditable arithmetic | done | `crunch()` sums in integer paise. Parsed values are still JS numbers: full integer-paise storage is a TODO. |
| Reader and explainer as two separate AI models | partial | Reader (`parse`/`pdfToCsv`) and explainer (`answer`) are separate stages, but both are rule-based. No LLM. |
| Model output untrusted, strict schema | partial | Parser output is validated by balance reconciliation; all text is HTML-escaped. |
| Incremental import, duplicate detection | partial | Count-aware merge and a duplicate report. Not yet a keyed HMAC fingerprint; ambiguous matches are not sent to review. |
| Reconciliation | done | Running-balance chain; direction auto-correction; newest-first detection. Opening and closing balance checks are a TODO. |
| Encrypted at rest, random DEK wrapped by KEK | done | Vault v2. KDF parameters are stored for later migration. |
| Argon2id | desktop-only | WebCrypto has no Argon2id. PBKDF2-SHA256 600k is used. |
| Passphrase throttling, auto-lock | partial | 5-minute idle lock; back-off after 3 failures. UI-level only, offline guessing is limited by PBKDF2 cost alone. |
| Delete originals and delete-all | done | Originals are never stored. Delete-all removes the key and ciphertext. |
| Encrypted export / restore | done | Copy / paste of the encrypted vault text. |
| Refunds not income; own-account transfers excluded | done | `Refund` and `Self transfer` categories (transfers are user-marked, with a suggestion). |
| Card repayments vs. purchases | partial | Shown as "Credit Card Bill". Counted as spending unless card statements are imported (double-counting rule TODO). |
| INR only; reject other currencies | partial | Assumes INR. No currency detection yet. |
| PDF and CSV, XLSX later | done | All three work. Scanned PDFs (OCR) are not supported. |
| Hybrid categorisation, user rules | partial | Rules, then user-assigned payee rules (saved in the vault). No AI suggestions. |
| Process isolation, no-network model processes, SQLCipher, signed installer, fuzzing, pen-test | desktop-only | Needs the Tauri/Rust build. |
| Local LLM explainer | desktop-only | Model download sizes and WebGPU requirements make this impractical for a one-click page. |

## Suggested path
1. **Now:** ship the web MVP; collect real statement layouts (redacted) into synthetic fixtures.
2. **Next:** Rust crate for the engine and parsers (the JS logic is the reference), then a Tauri shell reusing this UI.
3. **Then:** Model 1 and Model 2 as separate local processes behind the context gateway.
