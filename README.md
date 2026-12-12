# Ledgerly: private expense analyser

Drop in a bank statement (CSV, Excel or PDF) and get categories, trends and answers. Everything runs in the browser tab. Nothing is uploaded and there is no backend.

## How it works
1. **Reader** turns the file into rows. PDFs use the header's column positions; header-less PDFs infer columns from the data.
2. **Check**: the running balance is used to verify (and fix) every debit/credit direction. The page shows how many rows reconcile.
3. **Engine** (`crunch`) does all arithmetic in whole paise. The assistant only explains engine output.
4. **Vault** (optional): results are saved in `localStorage`, AES-256-GCM encrypted with a random key that is wrapped by a passphrase-derived key (PBKDF2-SHA256, 600k). No passphrase = no recovery. Original files are never stored.

## Screens (one at a time, no page scrolling)
Overview, Spending (category tiles), Trends, Name payees (one unknown payee at a time, with your bank's full narration), Transactions (paged search), Data & privacy (multi-file import, checks, vault, privacy proof). After an import the app opens the view you need: Name payees if much spending is unnamed, otherwise Overview.

## Run / test / deploy
- Open `index.html` in a browser, or `npm test` (Node 22+, no dependencies).
- Libraries: `vendor/` holds the pinned PDF and Excel readers, so the page loads nothing from outside. Add or refresh them with GitHub, Actions, "Vendor libraries", Run workflow.
- Vercel: `vercel.json` sets the same security policy as HTTP headers. Just push; no build step.
- Push to `main`: the workflow runs the tests and publishes `index.html` with GitHub Pages (Settings, Pages, Source: GitHub Actions).
- The bundled `<meta>` CSP sets `connect-src 'none'`, so the page cannot send data anywhere. Verify PDF/Excel import after any CSP change.

## Never commit real statements
`.gitignore` blocks `*.pdf *.xlsx *.csv`. Tests use synthetic data only.

See `docs/SPEC-001-mapping.md` for how this maps to the desktop architecture spec.
