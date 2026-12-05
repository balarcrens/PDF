---
title: "What Is a TIFF File? The Industry Standard for Archival Imaging"
description: "A technical guide to the Tagged Image File Format (TIFF), its multi-page directory structure, compression algorithms, and why archives and printing presses rely on it."
category: "file-formats"
categoryLabel: "File Formats"
publishedDate: 2026-02-25T09:00:00Z
updatedDate: 2026-11-23T10:00:00Z
author: "iFlexPDF Editorial Team"
authorRole: "Image Formats Specialist"
readingTime: "7 min read"
tags: ["TIFF", "Archiving", "File Formats", "Scanning", "Prepress"]
keywords: ["what is a tiff file", "tagged image file format", "how to open tiff", "tiff vs jpeg", "multi page tiff"]
primaryKeyword: "what is a tiff file"
searchIntent: "Educational - Understand TIFF file structure, Image File Directories (IFD), lossless compression, and archival use."
draft: false
references:
  - title: "Adobe Systems — TIFF Revision 6.0 Specification"
    url: "https://www.adobe.io/open/standards/TIFF.html"
  - title: "Library of Congress — Sustainability of Digital Formats: TIFF (Tagged Image File Format)"
    url: "https://www.loc.gov/preservation/digital/formats/fdd/fdd000022.shtml"
---

When institutions like the Library of Congress digitize historic manuscripts, medical facilities archive radiography scans, or commercial printing houses prepare large-format posters, you will rarely see them using consumer JPEG files. Instead, they store images in **TIFF (Tagged Image File Format)**—often paired with [PDF/A archival wrappers](/guides/pdf-vs-pdf-a/) and [OCR text layers](/guides/what-is-ocr-technology-in-pdf/) for searchable document repositories, or [PDF/X](/guides/what-is-a-pdf-x-file/) for press production.

What is a TIFF file, how is its internal tag-based architecture structured, and why has a format designed in the 1980s remained the undisputed standard for high-fidelity imaging?

## The Origin of TIFF: Standardizing Desktop Scanners

In 1986, the Aldus Corporation (the creators of PageMaker, later acquired by Adobe) developed TIFF to establish a universal format for desktop document scanners. At the time, every scanner manufacturer used incompatible proprietary image dumps.

TIFF solved this fragmentation by introducing an extensible, tag-based container format. Formalized in 1992 as **TIFF Revision 6.0**, the specification became the gold standard for high-end graphic design, electronic document imaging, and archival preservation.

## How a TIFF File Works Under the Hood

Unlike flat image files that assume fixed pixel layouts, a TIFF file is organized around flexible metadata blocks called **Image File Directories (IFDs)**:

```
[ TIFF Header (8 bytes) ]
- Byte Order: 'II' (Little-Endian) or 'MM' (Big-Endian)
- Version Number: 42 (0x002A)
- Offset to first Image File Directory (IFD)
          │
          ▼
[ Image File Directory 0 (Page 1) ]
- Tag 256: ImageWidth
- Tag 257: ImageLength
- Tag 258: BitsPerSample (e.g. 16-bit)
- Tag 259: Compression (Uncompressed, LZW, ZIP)
- Tag 262: PhotometricInterpretation (RGB, CMYK, CIELab)
- Tag 273: StripOffsets (Pointers to raw pixel data)
- Offset to next IFD ──────► [ Image File Directory 1 (Page 2) ]
```

### 1. The Header and Byte Ordering
The first two bytes of every TIFF file determine endianness:
- `II` (Intel): Little-endian byte order.
- `MM` (Motorola): Big-endian byte order.
The next two bytes are always the constant integer `42`—chosen as a whimsical reference to *The Hitchhiker's Guide to the Galaxy*, designating standard 32-bit TIFF. (Files exceeding 4 GB use the 64-bit **BigTIFF** extension, which uses version number `43`).

### 2. Multi-Page Architecture
One of TIFF's most distinctive capabilities is native **multi-page storage**. Because each IFD can point to subsequent IFDs anywhere in the file, a single `.tif` file can hold hundreds of distinct scanned document pages, each with its own resolution, dimensions, and compression scheme. (This made TIFF the foundational format for digital fax machines and early enterprise document management).

### 3. Bit Depth & Color Flexibility
Standard consumer formats limit images to 8 bits per channel. TIFF supports:
- **1-bit Bilevel:** Crisp black-and-white for text documents (using CCITT Group 4 fax compression).
- **8-bit, 16-bit, and 32-bit floating-point:** Capturing astronomical, medical, and scientific camera sensors without quantization error.
- **Color Spaces:** RGB, CMYK (for professional printing presses), YCbCr, and CIELab.

## TIFF Compression Schemes: Lossless by Design

A common misconception is that all TIFF files are uncompressed. In reality, TIFF supports a variety of compression algorithms specified in Tag 259:

| Compression Type | Tag Value | Nature of Compression | Ideal Application |
| :--- | :--- | :--- | :--- |
| **Uncompressed** | 1 | None (Raw raster dump) | Pure scientific archiving where byte manipulation is forbidden. |
| **CCITT Group 4** | 4 | Lossless (Run-length 2D) | 1-bit black-and-white scanned legal documents and faxes. |
| **LZW** | 5 | Lossless (Dictionary-based) | General graphics and multi-color scans. |
| **Deflate / ZIP** | 8 | Lossless (LZ77 + Huffman) | Modern archival storage with maximum space reduction. |
| **JPEG in TIFF** | 7 | Lossy (DCT) | Rarely used; degrades image quality and defeats TIFF's archival purpose. |

## TIFF vs. JPEG vs. PNG

| Feature | TIFF | JPEG | PNG |
| :--- | :--- | :--- | :--- |
| **Compression Quality** | Lossless (or uncompressed) | Lossy (discards fine data) | Lossless |
| **Multi-Page Support** | Yes (Built-in) | No | No |
| **Color Spaces** | RGB, CMYK, Lab, Grayscale | RGB, CMYK, Grayscale | RGB, Grayscale |
| **Max Bit Depth** | Up to 32-bit float | 8-bit per channel | 16-bit per channel |
| **Web Browser Support** | Not supported natively | Universal | Universal |
| **Typical File Size** | Very Large (20 MB – 500 MB) | Small (1 MB – 5 MB) | Medium (3 MB – 15 MB) |

## How to Open and Convert TIFF Files

Because web browsers (Chrome, Firefox, Safari) do not natively display TIFF images due to security and complexity considerations, you must view them in desktop software:
- **Windows:** Double-click to open in **Windows Photos** or **Windows Photo Viewer** (supports page flipping on multi-page TIFFs).
- **macOS:** Open natively in **Preview** (displays a thumbnail sidebar showing all pages).
- **Cross-Platform:** Free open-source viewers like **IrfanView**, **XnView**, and **ImageMagick**.

To convert a multi-page TIFF to a searchable PDF:
```bash
# Using ImageMagick or tiff2pdf
tiff2pdf -o document.pdf input_pages.tif
```
