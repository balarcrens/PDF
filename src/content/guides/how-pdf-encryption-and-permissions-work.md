---
title: "How PDF Encryption and Permission Passwords Work (AES-256 vs RC4)"
description: "An architectural guide to PDF encryption dictionaries under ISO 32000, comparing user passwords, owner permission flags, RC4 weaknesses, and AES-256 security."
category: "document-security"
categoryLabel: "Document Security"
publishedDate: 2026-07-10T09:00:00Z
updatedDate: 2026-12-01T10:00:00Z
author: "iFlexPDF Editorial Team"
authorRole: "Document Security Specialist"
readingTime: "8 min read"
tags: ["PDF Security", "AES-256", "ISO 32000", "Encryption"]
keywords: ["pdf encryption explained", "pdf user vs owner password", "aes-256 pdf security", "pdf permissions lock", "iso 32000 encryption"]
primaryKeyword: "how pdf encryption works"
searchIntent: "Informational - Understand PDF encryption algorithms, user vs owner passwords, and permission flag limitations."
draft: false
references:
  - title: "ISO 32000-2:2020 — PDF 2.0 Encryption Specifications (Section 7.6)"
    url: "https://www.iso.org/standard/75839.html"
  - title: "NIST SP 800-131A — Transitioning Cryptographic Algorithms"
    url: "https://csrc.nist.gov/publications/detail/sp/800-131a/rev-2/final"
  - title: "PDF Association — PDF Encryption & Digital Signatures"
    url: "https://www.pdfa.org/resource/pdf-specification-index/"
---

Protecting confidential contracts, medical records, and financial statements in PDF format often relies on password protection. Yet many users confuse **document open passwords** with **permission restrictions**, assuming both offer equal cryptographic protection. Understanding how the ISO 32000 specification implements encryption reveals why some PDF locks are mathematically robust while others can be bypassed in seconds.

## The Two Types of PDF Passwords

Within a PDF's `/Encrypt` dictionary, the standard defines two separate password mechanisms with fundamentally different security guarantees:

1. **User Password (Document Open Password):** Required to decrypt the file's text streams, embedded fonts, and image objects before a viewer can render page 1. Without the user password, the content streams remain ciphertext.
2. **Owner Password (Permissions Password):** Controls administrative actions such as printing, copying text, extracting pages, or editing form fields via a 32-bit integer flag (`/P` entry).

```
+-------------------------------------------------------------------+
| PDF Encryption Dictionary (/Encrypt)                              |
+-------------------------------------------------------------------+
| /V & /R  -> Algorithm Version & Revision (RC4-40, RC4-128, AES)   |
| /U       -> User Password Hash (decrypts content streams)         |
| /O       -> Owner Password Hash (gates permission changes)        |
| /P       -> 32-bit Permission Bitmask (print, copy, modify)       |
+-------------------------------------------------------------------+
```

### Why Owner Passwords Are Not True Security

If a PDF has an **owner password only** (meaning anyone can open and read it without typing a password, but copying or printing is disabled), the file is still encrypted using a known default padding string so viewers can open it automatically. The `/P` permission bitmask is simply an **honor-system policy** enforced by compliant readers like Adobe Acrobat. Non-compliant utilities or command-line parsers can legally ignore the `/P` flags or rewrite the dictionary without them, immediately unlocking printing and copying.

## Evolution of PDF Encryption Algorithms

Over three decades, PDF encryption evolved through multiple ISO revisions as computing power rendered older ciphers obsolete:

| PDF Version | Algorithm | Key Length | Security Status | Recommended Use |
| :--- | :--- | :--- | :--- | :--- |
| **PDF 1.1 – 1.3** | RC4 | 40-bit | **Broken** (brute-forced in seconds) | Never use for sensitive data |
| **PDF 1.4 – 1.5** | RC4 | 128-bit | **Deprecated** (weak MD5 key derivation) | Avoid for new documents |
| **PDF 1.6** | AES | 128-bit | Acceptable for legacy systems | Legacy enterprise compatibility |
| **PDF 1.7 (Ext 3) / 2.0** | **AES-256** | 256-bit | **Current Standard** (SHA-256 + random salt) | Confidential legal, medical, & financial files |

### What Changed in PDF 2.0 (ISO 32000-2)

PDF 2.0 formally deprecated RC4 and older MD5-based key derivation routines, standardizing **256-bit AES in CBC mode** paired with salted SHA-256 / SHA-384 / SHA-512 key derivation (`R=6`). This eliminates precomputed rainbow-table attacks and significantly slows offline brute-force attempts.

## What PDF Encryption Does Not Encrypt

Even when strong AES-256 encryption is enabled, certain structural components may remain readable depending on configuration:
- **File Header and Cross-Reference Structure:** Version markers (`%PDF-1.7`) and byte offsets remain visible so parsers can locate the `/Encrypt` dictionary.
- **Unencrypted XMP Metadata (`/EncryptMetadata false`):** Some enterprise archiving workflows leave descriptive metadata unencrypted so search indexers can read the document title and keywords without decrypting the payload. If your document title or author fields contain confidential information, verify that metadata encryption is enabled.

## Encryption vs. Digital Signatures

Password encryption controls **who can read** a file, whereas a cryptographic **digital signature** (using PKCS#7 / CAdES certificates) proves **who authored it** and guarantees **nobody altered a single byte** after signing. Encrypted files can still be altered by anyone who possesses the password unless they are also digitally signed.

## Best Practices for Securing Sensitive PDFs

1. **Always Require a Strong User Password for Confidentiality:** Never rely solely on a permissions password to prevent unauthorized sharing or text extraction.
2. **Select AES-256 (Acrobat X / PDF 2.0 Compatibility):** Avoid "Acrobat 5/6 compatibility" export presets, which silently downgrade encryption to weak RC4.
3. **Encrypt Metadata:** Ensure metadata encryption is active so sensitive subject lines or project names do not leak in plaintext [XMP metadata packets](/guides/what-is-pdf-metadata/).
4. **Sanitize Before Encrypting:** Remove hidden revisions, comments, and embedded attachments first—and apply [true content-stream redaction](/guides/true-pdf-redaction-vs-black-boxes/) before sharing—because encryption protects a file in transit, not against an authorized recipient inspecting hidden layers.
