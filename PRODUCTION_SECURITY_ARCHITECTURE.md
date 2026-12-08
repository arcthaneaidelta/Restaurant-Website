# Proposed Production Security & Document Handling Architecture

> **Developer & Stakeholder Technical Note**
>
> The current **HEARTH & FIELD** web application is an interactive **frontend-only demonstration**. All application forms, multi-step workflows, and document selectors (Franchise Inquiry, Career Application, Commercial Real Estate Submission, and Community Partnership Inquiry) run strictly in browser memory. Selected files are **never transmitted, persisted, encrypted, or stored** on any server during this demonstration, and client-side validation is strictly a user-experience aid rather than a security boundary.

---

## Production Security Architecture (Recommended Implementation)

When transitioning this demonstration into a live production franchise platform handling confidential business disclosures, resumes, and commercial property packages, the following architecture is recommended:

1. **Frontend Hosting (`Firebase Hosting`)**
   - Serve compiled static assets over HTTPS with strict Content Security Policy (CSP), HSTS, and immutable asset caching.
   - Never embed Firebase service account keys, storage bucket admin credentials, or private API secrets in frontend bundles.

2. **Administrative Identity & Access (`Firebase Authentication`)**
   - Require multi-factor authenticated staff sessions with role-based custom claims (`franchise_review`, `hr_recruitment`, `real_estate_acquisitions`) before any administrative dashboard or document retrieval endpoint can be accessed.

3. **Trusted Upload Authorization (`Firebase Cloud Functions` / `Cloud Run`)**
   - All form submissions pass through server-side HTTPS endpoints protected by rate limiting and bot-mitigation checks.
   - The backend validates schema integrity, MIME headers, file extensions, and declared byte size before issuing a **short-lived, single-use V4 signed upload URL** scoped to an exact content length and MIME type.

4. **Isolated Quarantine & Private Storage (`Google Cloud Storage`)**
   - Uploaded documents land initially in a **non-public quarantine bucket** with uniform bucket-level access enabled and zero public ACLs.
   - All objects are encrypted at rest (Google-managed AES-256 or customer-managed KMS keys) and transmitted exclusively over TLS 1.2+.

5. **Server-Side Verification & Malware Scanning**
   - An event-driven Cloud Function / Cloud Run worker inspects actual file magic bytes (preventing disguised executables) and runs an isolated malware scan (e.g., containerized ClamAV worker or dedicated cloud malware-scanning service).
   - Files remain quarantined and inaccessible to staff UI until the scan passes. Malicious or malformed files are automatically purged and logged.

6. **Restricted Retrieval & Audit Logging**
   - Clean files are promoted to a private production bucket partitioned by department.
   - Authorized reviewers retrieve documents via short-lived signed download URLs generated on demand after server-side permission verification.
   - Every upload, scan result, permission check, and download action is recorded in immutable server-side audit logs.

7. **Retention & Privacy Compliance (PIPEDA / Provincial Privacy Standards)**
   - Automated Object Lifecycle Management policies purge declined or expired applicant documents (e.g., 90–180 days post-review) in accordance with Canadian privacy disclosures.
