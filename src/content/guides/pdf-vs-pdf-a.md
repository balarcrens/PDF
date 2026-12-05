---
title: "PDF vs PDF/A: What's the Difference? Long-Term Archiving Explained"
description: "Understand the critical differences between standard PDF and PDF/A (ISO 19005). Learn conformance levels (1b, 2b, 2u, 3), prohibited features, and legal archiving rules."
category: "document-technology"
categoryLabel: "Document Technology"
publishedDate: 2026-02-20T09:00:00Z
updatedDate: 2026-11-23T10:00:00Z
author: "iFlexPDF Editorial Team"
authorRole: "Archival Standards Specialist"
readingTime: "8 min read"
tags: ["PDF/A", "ISO 19005", "Archiving", "Document Standards", "Legal Compliance"]
keywords: ["pdf vs pdf a", "difference between pdf and pdf a", "what is pdf a", "pdf a conformance levels", "pdf a 1b vs 2b"]
primaryKeyword: "pdf vs pdf a"
searchIntent: "Educational - Compare standard ISO 32000 PDF with ISO 19005 PDF/A archiving standards and explain conformance levels."
draft: false
references:
  - title: "ISO 19005-1:2005 Document management — Electronic document file format for long-term preservation (PDF/A-1)"
    url: "https://www.iso.org/standard/38920.html"
  - title: "ISO 19005-4:2020 Electronic document file format for long-term preservation — Part 4: Use of ISO 32000-2 (PDF/A-4)"
    url: "https://www.iso.org/standard/76508.html"
  - title: "PDF Association — PDF/A Factsheet and Compliance Guidelines"
    url: "https://www.pdfa.org/resource/pdfa-factsheet/"
---

When submitting documents to government portals, judicial electronic filing systems (CM/ECF), institutional repositories, or patent offices, you will often find an explicit requirement: **"Files must be submitted in PDF/A format."** While a [standard PDF](/guides/what-is-a-pdf-file/) guarantees short-term layout stability, **PDF/A** is engineered specifically for long-term [document retention and archiving](/guides/what-is-pdf-retention-and-archiving/).

Standard PDF files and PDF/A files share the exact same `.pdf` file extension and look identical on screen today. What makes PDF/A different, why was this specialized standard created, and why will standard PDFs eventually fail to render decades in the future?

## The Problem: The "Digital Dark Age" Risk

A standard PDF (governed by ISO 32000) was engineered as an interactive, versatile presentation format. To support diverse business applications, standard PDF permits dynamic features:
- Referencing external fonts installed on the host operating system.
- Executing embedded JavaScript scripts to calculate form totals.
- Embedding external multimedia (audio clips, 3D Flash animations, video streams).
- Password encryption that prevents unauthorized readers from accessing content.
- Dynamic external URL links to retrieve remote images.

While these features are helpful in everyday business, they are **catastrophic for long-term preservation**:
- If you open a 20-year-old standard PDF that relied on a system font named *Arial* from Windows 98, and that font no longer exists on a future computer running in 2050, the document will suffer font substitution, distorting line wraps and misaligning financial tables.
- If an embedded script relies on an obsolete JavaScript runtime, the file may fail to open or prompt security errors.

To solve this, the International Organization for Standardization released **PDF/A (ISO 19005)**: an electronic document standard specifically restricted to guarantee that a file can be reproduced identically **regardless of what software or hardware is used in 50 or 100 years**.

## The Golden Rule of PDF/A: 100% Self-Contained

The foundational principle of PDF/A is simple: **Everything necessary to render the document with exact visual fidelity must be stored directly inside the file itself.**

To achieve this, ISO 19005 mandates strict additions and strict prohibitions:

### Mandatory Features in PDF/A:
1. **100% Font Embedding:** Every single font used in the document (including all glyph metrics and outlines) must be fully embedded or subsetted inside the file.
2. **Device-Independent Color Profiles:** All color spaces must be defined using standardized ICC color profiles to ensure colors do not shift when printed or displayed on different monitors.
3. **Structured XMP Metadata:** Standardized metadata (title, author, creation date, and PDF/A conformance level) must be embedded using Extensible Metadata Platform (XMP) data streams.

### Strictly Prohibited Features in PDF/A:
1. **No Audio or Video:** Multimedia files cannot be embedded.
2. **No Executable JavaScript:** Code execution is entirely blocked to prevent security vulnerabilities and dynamic rendering changes.
3. **No External References:** The file cannot depend on external assets, fonts, or web links to display page content.
4. **No Password Encryption:** Cryptographic passwords and encryption keys are strictly banned, because encryption passwords are easily lost over decades, rendering archival data permanently unrecoverable.
5. **No LZW Compression:** Early PDF/A standards prohibited LZW due to historic patent claims; Flate (ZIP) compression is used instead.

## PDF vs. PDF/A: Side-by-Side Architectural Breakdown

| Feature / Capability | Standard PDF (ISO 32000) | PDF/A (ISO 19005) |
| :--- | :--- | :--- |
| **Primary Objective** | Universal document interchange and interactive presentation. | Guaranteed visual reproduction for decades or centuries. |
| **Font Storage** | Fonts can be embedded, subsetted, or merely referenced by name. | **100% mandatory embedding** of all font glyph programs. |
| **Embedded JavaScript** | Fully supported (AcroForms / scripts). | **Strictly prohibited.** |
| **Audio & Video** | Fully supported. | **Strictly prohibited.** |
| **Encryption / Password** | Fully supported (AES-256). | **Strictly prohibited** (must be openable without credentials). |
| **Color Management** | Optional device-dependent RGB/CMYK allowed. | **Mandatory device-independent ICC profiles.** |
| **File Extension** | `.pdf` | `.pdf` |

## Understanding PDF/A Parts and Conformance Levels

PDF/A has evolved through four generational parts, each paired with conformance letters that specify the degree of compliance:

### The 4 Parts of the Standard:
- **PDF/A-1 (ISO 19005-1:2005):** Based on PDF 1.4. The classic baseline for government records.
- **PDF/A-2 (ISO 19005-2:2011):** Based on ISO 32000-1 (PDF 1.7). Adds support for JPEG 2000 image compression, transparency, and embedding other PDF/A documents as attachments.
- **PDF/A-3 (ISO 19005-3:2012):** Identical to PDF/A-2, with one crucial addition: it permits embedding **any arbitrary file format** (such as original raw CSV data, XML invoices, or CAD drawings) as an attachment inside the PDF/A container. (Widely used for hybrid European e-invoicing standards like ZUGFeRD and Factur-X).
- **PDF/A-4 (ISO 19005-4:2020):** Based on ISO 32000-2 (PDF 2.0). Simplifies conformance levels.

### Conformance Letters (The Suffixes):
When saving as PDF/A-1 or PDF/A-2, you must select a conformance level:
- **Level B (Basic - e.g., PDF/A-1b, PDF/A-2b):** Guarantees that the document's visual appearance will render identically. This is the most common and easiest level to achieve when converting legacy files.
- **Level U (Unicode - e.g., PDF/A-2u):** Requires everything in Level B, plus mandatory Unicode mapping (`ToUnicode`) for all embedded fonts, ensuring text can be searched and copied.
- **Level A (Accessible - e.g., PDF/A-1a, PDF/A-2a):** The highest tier. Requires everything in Level B and U, plus a complete logical structure tree (tagged PDF) with semantic hierarchy (H1, H2, tables, alt text) for screen-reading assistive technologies.

## How to Verify If a File is True PDF/A

Most modern viewers show an informational banner when opening a PDF/A document. In Adobe Acrobat Reader, a blue ribbon appears across the top stating: **"The file you have opened complies with the PDF/A standard and has been opened read-only to prevent modification."**

To formally validate conformance:
1. Open the file in a standards-compliant validator such as **VeraPDF** (the open-source reference validator funded by the European Commission and PDF Association).
2. VeraPDF parses every indirect object, validates embedded ICC profiles, checks font glyph completeness, and generates a compliance certificate.
