---
title: "What Is a Tagged PDF? Document Accessibility and PDF/UA Explained"
description: "Discover what a Tagged PDF is, how the Logical Structure Tree enables screen readers, Section 508 compliance, and the PDF/UA (ISO 14289) accessibility standard."
category: "pdf-guides"
categoryLabel: "PDF Guides"
publishedDate: 2026-04-20T09:00:00Z
updatedDate: 2026-12-06T10:00:00Z
author: "iFlexPDF Editorial Team"
authorRole: "Editorial Publication"
readingTime: "7 min read"
tags: ["Tagged PDF", "Accessibility", "PDF/UA", "Section 508", "Screen Readers"]
keywords: ["what is a tagged pdf", "pdf accessibility", "pdf ua standard", "structtreeroot", "how to make pdf accessible"]
primaryKeyword: "what is a tagged pdf"
searchIntent: "Educational & Compliance - Understand logical structure trees, screen reader accessibility, and PDF/UA standards."
draft: false
references:
  - title: "ISO 14289-1:2014 Document management applications — Electronic document file format enhancement for accessibility (PDF/UA-1)"
    url: "https://www.iso.org/standard/64599.html"
  - title: "ISO 32000-1:2008 — Clause 14.7: Logical Structure & Clause 14.8: Tagged PDF"
    url: "https://www.iso.org/standard/51502.html"
  - title: "PDF Association — Tagged PDF Best Practice Guide"
    url: "https://www.pdfa.org/resource/tagged-pdf-best-practice-guide-syntax/"
---

When a sighted person looks at a magazine layout, academic paper, or multi-column corporate report, their eyes effortlessly parse the structure:
- They recognize that a giant bold line at the top is the main title (`H1`).
- They naturally follow multi-column text downwards, jumping to the top of column 2 instead of reading straight across both columns horizontally.
- They know that a table must be read row by row, connecting cell values to the header at the top of each column.

Now imagine being visually impaired and relying on a **screen reader** (such as JAWS, NVDA, or Apple VoiceOver) to read that same document aloud.

Without semantic structure, the screen reader sees only an unordered sequence of drawing commands. It will read across columns, garble table cells, and skip important diagram descriptions.

The technology that solves this is the **Tagged PDF**—the foundation of the international accessibility standard **PDF/UA (ISO 14289)**.

## How a Tagged PDF Works: The Logical Structure Tree

A standard PDF is purely visual; it stores where to paint ink on a page canvas. A **Tagged PDF**, defined in Clause 14.8 of ISO 32000, adds a hidden, parallel semantic data model called the **Logical Structure Tree (`StructTreeRoot`)**.

Just as HTML uses tags like `<h1>`, `<p>`, `<table>`, and `<img>` to give meaning to content on a webpage, a Tagged PDF injects an XML-like hierarchy of structural element dictionaries (`StructElem`) behind the visual content:

```
[ LOGICAL STRUCTURE TREE ]
<Document>
├── <H1> "Annual Financial Performance"
├── <P>  "In the fiscal year 2026, operating revenue expanded..."
├── <Table>
│   ├── <TR>
│   │   ├── <TH> "Quarter"
│   │   └── <TH> "Revenue ($M)"
│   └── <TR>
│       ├── <TD> "Q1"
│       └── <TD> "45.2"
└── <Figure Alt="Chart showing quarterly revenue increasing from 45.2 to 62.1 million dollars">
```

### The 4 Essential Functions of Tags:

1. **Logical Reading Order:** Explicitly defines which paragraph comes first, second, and third, preventing multi-column articles or sidebar callout boxes from being read out of order.
2. **Heading Hierarchy (`H1` to `H6`):** Allows screen reader users to press keyboard shortcuts (such as the `H` key) to skim from chapter to chapter without listening to every word.
3. **Table Structure (`Table`, `TR`, `TH`, `TD`):** Associates each data cell with its corresponding header cell, so when a user lands on a number like "45.2", the software announces: *"Quarter: Q1, Revenue: 45.2 million."*
4. **Alternative Text (`/Alt`):** Provides descriptive text strings for visual images, logos, and charts, ensuring non-visual users receive the same factual information.

## PDF/UA (Universal Accessibility - ISO 14289)

To eliminate ambiguity across different software implementations, the International Organization for Standardization published **PDF/UA (ISO 14289)**.

PDF/UA mandates that:
- Every meaningful visual element must be tagged.
- Non-semantic decorative items (such as page borders, background watermarks, or page divider lines) must be explicitly marked as **Artifacts** (`/Artifact`) so screen readers ignore them.
- All text must have valid Unicode mapping (`ToUnicode`).
- Document language must be explicitly declared (e.g., `/Lang (en-US)`).
- Document title must be present in the metadata and displayed in the viewer title bar.

## Tagged vs. Untagged PDF: Why the Difference Matters

| Feature | Tagged PDF (PDF/UA Compliant) | Untagged PDF |
| :--- | :--- | :--- |
| **Screen Reader Usability** | Exceptional (Speaks headings, tables, alt text) | Catastrophic (Reads scrambled text) |
| **Mobile Screen Reflow** | Can reflow text to fit small smartphone screens | Rigid coordinates; requires pinching/scrolling |
| **Accessibility Compliance (Section 508 / EN 301 549)** | **Supports compliance when validated against PDF/UA & WCAG** | **Non-Compliant** (Lacks structural navigation) |
| **Search Engine Understanding** | High semantic comprehension for indexing | Flat text extraction only |
| **Visual Appearance on Screen** | Identical visual rendering | Identical visual rendering |

## How to Check If Your PDF Is Tagged

You can inspect the tag status of any document in three seconds:

1. Open the PDF in **Adobe Acrobat Reader**.
2. Press `Ctrl + D` (or `Cmd + D` on Mac) to view **Document Properties**.
3. In the lower-left corner of the **Description** tab, look for:
   - **Tagged PDF: Yes** &rarr; The document contains a logical structure tree.
   - **Tagged PDF: No** &rarr; The document is untagged.

## How to Create an Accessible Tagged PDF

Creating tags manually after a document is exported is difficult. The most efficient strategy is to **author with accessibility in mind**:
- **In Microsoft Word:** Use real Word heading styles (Heading 1, Heading 2). Add Alt Text to all images. When exporting, click `File > Export > Create PDF/XPS`, click **Options**, and ensure **Document structure tags for accessibility** is checked.
- **In Adobe InDesign:** Map paragraph styles to export tags (e.g., map style "SectionTitle" to `H2`). Set up the Articles panel to define reading order, and export with **Create Tagged PDF** selected.

For strict public-sector or assistive compliance beyond basic tags, review the [PDF/UA (ISO 14289) accessibility standard](/guides/what-is-pdf-ua-accessibility-standard/)—and if users struggle to highlight text in an untagged file, see our guide on [why PDF text cannot be selected](/guides/why-cant-i-select-text-in-a-pdf/).
