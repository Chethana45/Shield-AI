# ShieldAI Security Guidelines & Threat Model

Security is a first-class citizen across all layers of ShieldAI.

## 1. Untrusted Input Principle
All user-supplied content (text messages, uploaded images, PDFs, URL targets) is treated as potentially adversarial:
- Content is strictly separated from system prompt templates (Prompt Injection defense).
- Uploaded files are validated via magic-bytes signatures and size limits.
- Extracted text is stripped of dangerous control sequences.

## 2. Server-Side Request Forgery (SSRF) Hardening
The Website Risk Analyzer uses a dedicated `SafeURLFetcher` abstraction:
- Blocks RFC 1918 private subnets (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`).
- Blocks loopback addresses (`127.0.0.0/8`, `::1`).
- Blocks cloud metadata endpoints (`169.254.169.254`, Google/Azure metadata hostnames).
- Limits response sizes to 5MB and redirect chains to max 3 hops.
- Re-resolves DNS at every redirect step before fetching.

## 3. Data Privacy & Minimization
- No plaintext passwords (mature auth providers utilized).
- Redaction of sensitive user headers and documents in structured logs.
- Support for user investigation deletion and data export.

## 4. API & Rate Limiting Controls
- Standard tier rate limiting (100 reqs / 15 mins).
- Strict tier rate limiting for sensitive operations.
- Security headers enforced via `helmet`.
- Request ID propagation via `x-request-id` on every response.
- No internal stack traces leaked to clients in error responses.
