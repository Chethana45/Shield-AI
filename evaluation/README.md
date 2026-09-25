# ShieldAI — AI Evaluation & Benchmark Dataset

This directory contains benchmark test cases for evaluating TruthLens detection accuracy, signal extraction precision, false positive rates, and calibration.

## Structure
- `scams/`: General scam messages (WhatsApp, SMS, Telegram, Social Media)
- `legitimate/`: Benign messages, authentic employment emails, and genuine contracts (to measure and minimize false positives)
- `phishing/`: Credential harvesting, urgent banking alerts, and spoofed notices
- `jobs/`: Recruitment fraud, fake equipment fees, and unverified hiring syndicates
- `contracts/`: Real-world agreements with complex lock-ins, auto-renewals, and liability clauses
- `websites/`: Deceptive domains, lookalike websites, and verified authentic portals
- `subscriptions/`: Free-trial traps, cancellation dark patterns, and hidden recurring fees

## Evaluation Metrics
1. **Precision & Recall**: Accurate detection of fraudulent vs benign inputs.
2. **False Positive Rate**: Ensuring legitimate communications are not incorrectly flagged as high risk.
3. **Evidence Extraction Completeness**: Verifying that every identified risk is supported by extracted text/signals.
4. **Explain Mode Fidelity**: Confirming that plain-language translations preserve the core legal/practical meaning.
