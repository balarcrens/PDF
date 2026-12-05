---
title: "What Is an XLSM File? Excel Macro-Enabled Spreadsheets Explained"
description: "A complete guide to the XLSM format, Visual Basic for Applications (VBA) macro execution, the vbaProject.bin binary stream, and critical security rules."
category: "file-formats"
categoryLabel: "File Formats"
publishedDate: 2026-04-25T09:00:00Z
updatedDate: 2026-11-25T10:00:00Z
author: "iFlexPDF Editorial Team"
authorRole: "Data Formats Specialist"
readingTime: "6 min read"
tags: ["XLSM", "Excel", "VBA", "Macros", "Cybersecurity", "Spreadsheets"]
keywords: ["what is an xlsm file", "xlsm vs xlsx", "excel macro enabled format", "open xlsm safely", "vbaProject bin"]
primaryKeyword: "what is an xlsm file"
searchIntent: "Educational & Security - Understand what XLSM files are, how VBA macros run, and why security warnings appear."
draft: false
references:
  - title: "ISO/IEC 29500-1:2016 — Office Open XML File Formats"
    url: "https://www.iso.org/standard/71691.html"
  - title: "Microsoft Learn — [MS-OVBA]: Office VBA File Format Structure"
    url: "https://learn.microsoft.com/en-us/openspecs/office_file_formats/ms-ovba/"
---

When downloading a financial budget template, an automated invoicing workbook, or an enterprise reporting tool in Microsoft Excel, you may notice that instead of the standard `.xlsx` extension, the file ends in `.xlsm`.

When you open the file, Microsoft Excel often displays a yellow security banner across the top: **"SECURITY WARNING: Macros have been disabled. Enable Content."**

What is an XLSM file, how does it differ from a standard XLSX spreadsheet, and why does Microsoft treat it with heightened security scrutiny?

## The Origin: Why Microsoft Separated XLSX and XLSM

In legacy versions of Microsoft Office (Excel 97–2003), all spreadsheets were saved with the generic `.xls` extension. 

Because legacy `.xls` files were monolithic binary byte dumps, executable computer code written in **Visual Basic for Applications (VBA)** could be silently embedded inside the file alongside everyday financial numbers. Cybercriminals weaponized this design:
- A user would open a seemingly harmless invoice named `invoice.xls`.
- A hidden macro script would automatically execute in the background (`Auto_Open`), downloading malware or encrypting hard drives.

When Microsoft redesigned the Office formats in 2007 around the open **Office Open XML (ISO/IEC 29500)** standard, they instituted a strict architectural separation:
1. **`.xlsx` (Macro-Free):** Standard spreadsheets. By strict specification, an `.xlsx` file **cannot contain or execute macro code**. If you write a macro inside a workbook and attempt to save it as `.xlsx`, Excel strips the code out entirely.
2. **`.xlsm` (Macro-Enabled):** Explicitly designated for spreadsheets containing executable VBA macro routines.

This intentional separation allows IT administrators and corporate email gateways to immediately quarantine or inspect `.xlsm` files while permitting safe `.xlsx` documents to pass freely.

## The Secret Architecture: The `vbaProject.bin` Stream

Just like `.xlsx`, an `.xlsm` file is fundamentally an Open Packaging Conventions (OPC) **ZIP package**.

If you rename an `.xlsm` file to `.zip` and extract its contents, you will find all the standard SpreadsheetML parts (`xl/workbook.xml`, `xl/worksheets/sheet1.xml`, `xl/styles.xml`). But inside the `xl/` folder, you will discover one additional critical component:

```
workbook.xlsm (ZIP Package)
├── [Content_Types].xml
├── xl/
│   ├── workbook.xml
│   ├── sharedStrings.xml
│   ├── worksheets/
│   │   └── sheet1.xml
│   └── vbaProject.bin    <-- The compiled binary stream containing all VBA macros!
```

The file **`vbaProject.bin`** is an OLE (Object Linking and Embedding) Compound File containing the compiled P-code (pseudo-code), source code text, and execution triggers for all user-defined VBA modules, UserForms, and Class Modules in the workbook.

## XLSM vs. XLSX: Side-by-Side Comparison

| Feature | XLSM (Macro-Enabled) | XLSX (Standard) |
| :--- | :--- | :--- |
| **Executes VBA Macros?** | **Yes** | **Strictly prohibited** (Cannot run code) |
| **Default in Excel?** | No (Must choose explicitly) | Yes |
| **Max Rows / Columns** | 1,048,576 rows / 16,384 cols | 1,048,576 rows / 16,384 cols |
| **File Architecture** | ZIP + XML + `vbaProject.bin` | ZIP + XML only |
| **Security Risk Profile** | Higher (Can run arbitrary scripts) | Safe from macro execution |
| **Email Gateway Behavior** | Often scanned or blocked by firewalls | Allowed through without friction |

## What Can VBA Macros in an XLSM File Actually Do?

When you click "Enable Content" on an XLSM file, the VBA runtime grants the embedded script significant power over your local computer, including:
- **Productive Tasks:** Automatically formatting reports, scraping web data, connecting to external SQL databases, consolidating 50 worksheets with one click, and generating custom PDFs.
- **Malicious Capabilities:** Spawning Windows PowerShell processes, creating or deleting files on your hard drive, contacting remote command-and-control servers, or reading system registry keys.

## Security Best Practices for XLSM Files

1. **Never Click "Enable Content" on Unsolicited Files:** If you receive an unexpected email attachment claiming to be an invoice or shipping receipt ending in `.xlsm`, do not enable macros. Authentic billing receipts should be static PDFs or CSVs, never macro spreadsheets.
2. **Inspect the Code First:** You can view the embedded VBA code safely before allowing it to run:
   - Open the file without clicking "Enable Content".
   - Press `Alt + F11` to open the Visual Basic Editor.
   - Inspect the code modules in the project tree to verify what the script actually does.
3. **Save Finished Workbooks as [XLSX](/guides/what-is-an-xlsx-file/):** Once an automated macro has calculated data and the final report is ready to send to clients, use `Save As > Excel Workbook (*.xlsx)` to strip the code and share a safe, clean spreadsheet—or export to [PDF](/guides/what-is-a-pdf-file/) for fixed-layout distribution (and see [`.xlsb`](/guides/what-is-an-xlsb-file/) for binary macro workbooks).
