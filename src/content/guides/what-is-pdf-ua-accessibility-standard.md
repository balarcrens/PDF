---
title: "What Is PDF/UA (ISO 14289)? Accessible Documents and Screen Reader Standards"
description: "An in-depth guide to the PDF/UA (Universal Accessibility) standard, semantic structure trees, WCAG alignment, alt text, and building assistive-ready PDFs."
category: "document-technology"
categoryLabel: "Document Technology"
publishedDate: 2026-08-20T09:00:00Z
updatedDate: 2026-12-01T10:00:00Z
author: "iFlexPDF Editorial Team"
authorRole: "Document Accessibility Specialist"
readingTime: "7 min read"
tags: ["PDF/UA", "ISO 14289", "Accessibility", "WCAG"]
keywords: ["what is pdf/ua", "iso 14289 explained", "accessible pdf standard", "pdf screen reader structure tree", "pdf/ua vs tagged pdf"]
primaryKeyword: "what is pdf/ua"
searchIntent: "Informational - Understand the ISO 14289 PDF/UA accessibility standard and how it differs from basic tagged PDFs."
draft: false
references:
  - title: "ISO 14289-1 / ISO 14289-2 — Document management applications — Electronic document file format enhancement for accessibility (PDF/UA)"
    url: "https://www.iso.org/standard/82278.html"
  - title: "PDF Association — PDF/UA Matterhorn Protocol"
    url: "https://www.pdfa.org/resource/the-matterhorn-protocol/"
  - title: "W3C — PDF Techniques for WCAG 2.0 / 2.1"
    url: "https://www.w3.org/TR/WCAG20-TECHS/pdf"
---

A visually polished PDF looks identical to sighted readers whether or not it has internal structure—but to a blind user navigating with NVDA, JAWS, or VoiceOver, an untagged PDF can read out of order, skip table headers, or announce nothing at all. **PDF/UA (Universal Accessibility)**, standardized internationally as **ISO 14289**, defines strict technical rules ensuring PDF files are fully navigable by assistive technologies.

## PDF/UA vs. a Plain Tagged PDF

Adding basic tags to a PDF does not automatically make it accessible (see our overview of [what a tagged PDF is](/guides/what-is-a-tagged-pdf/)). A PDF can contain tags that are empty, misordered, or missing alternative descriptions. **PDF/UA** closes those loopholes by making normative rules mandatory:

| Requirement | Standard PDF | Basic Tagged PDF | PDF/UA (ISO 14289) |
| :--- | :--- | :--- | :--- |
| **Logical Structure Tree** | Optional | Present | **Mandatory & validated** |
| **Reading Order Matches Visual Flow** | Not enforced | Often scrambled in multi-column layouts | **Strictly required** |
| **Heading Hierarchy (`H1`–`H6`)** | None | Often skipped levels | **Sequential nesting enforced** |
| **Alternative Text on Figures** | None | Optional | **Mandatory (or marked Artifact)** |
| **Table Header Associations (`TH`)** | None | Frequently missing scope | **Required for data tables** |
| **Document Language & Title** | Optional | Optional | **Required in catalog & XMP** |

## Key Technical Pillars of PDF/UA

### 1. Semantic Tags and Artifacts
Every meaningful element on a page must be assigned an accurate structure tag (`<H1>`, `<P>`, `<L>`, `<Table>`, `<Figure>`). Purely decorative elements—such as page borders, background shading, or repeated running headers/footers—must be explicitly tagged as **Artifacts** so screen readers do not interrupt a sentence mid-paragraph to read `"Page 4 of 12"`.

### 2. Logical Reading Order
In newsletters, academic journals, and financial reports with sidebars and two-column grids, visual coordinates (`x, y`) do not reflect reading flow. PDF/UA requires the logical structure tree to sequence columns top-to-bottom, left-to-right (or right-to-left for RTL languages) independently of how objects were drawn in the page stream.

### 3. Unicode Mapping and Embedded Fonts
Every character rendered on screen must map to a valid Unicode value via a `ToUnicode` CMap, and all fonts must be embedded. Without Unicode mapping, assistive tools hear gibberish or silence even if the glyph looks normal visually (the same root cause behind [unsearchable or garbled PDF text](/guides/why-is-pdf-text-showing-as-squares/)).

### 4. Interactive Forms and Tab Order
Form fields (`Tx` text inputs, `Btn` checkboxes) must carry descriptive `/TU` tooltip labels and follow a logical keyboard tab order matching the visual form layout.

> **PDF/UA-1 vs. PDF/UA-2:** PDF/UA-1 (ISO 14289-1) builds on PDF 1.7, while PDF/UA-2 (ISO 14289-2) aligns with [PDF 2.0 (ISO 32000-2)](/guides/what-is-a-pdf-file/) and introduces stricter structure-tree semantics and MathML support for scientific notation.

## Testing Compliance: Automated vs. Manual Checks

Automated validators (such as **veraPDF** or the **PAC — PDF Accessibility Checker**) verify all machine-testable rules in the **Matterhorn Protocol** (e.g., missing alt text, unembedded fonts, broken tag nesting). However, **human verification** remains essential for:
- Confirming the reading order of complex charts and multi-column callouts actually makes sense aloud.
- Checking that image `Alt` descriptions convey meaningful context rather than generic filenames like `"image001.png"`.
- Verifying color contrast ratios meet WCAG AA (`4.5:1` for normal body text).

## How to Produce PDF/UA Files Cleanly

1. **Start With Structured Styles in the Source Document:** Use real Heading 1/2/3 styles, native bullet lists, and marked header rows in Word, LibreOffice Writer, or InDesign rather than manually enlarging bold text.
2. **Never "Print to PDF" for Accessible Documents:** Virtual PDF printers flatten all semantic tags into raw drawing strokes. Always use **Export -> Create PDF** with "Document structure tags for accessibility" enabled.
3. **Run Matterhorn / veraPDF Validation:** Verify zero structural errors before publishing public-sector, educational, or compliance documents.
