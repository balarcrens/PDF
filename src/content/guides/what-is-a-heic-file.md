---
title: "What Is a HEIC File? Apple's Modern Photo Format Explained"
description: "A technical breakdown of the HEIC image format, how HEIF containers encapsulate HEVC compression, and how to view or convert HEIC photos on Windows and Android."
category: "image-formats"
categoryLabel: "Image Formats"
publishedDate: 2026-01-25T09:00:00Z
updatedDate: 2026-12-06T10:00:00Z
author: "iFlexPDF Editorial Team"
authorRole: "Editorial Publication"
readingTime: "6 min read"
tags: ["HEIC", "HEIF", "Apple", "Image Formats", "Smartphones"]
keywords: ["what is a heic file", "how to open heic", "heic vs jpg", "heic on windows", "high efficiency image format"]
primaryKeyword: "what is a heic file"
searchIntent: "Informational - Understand why iPhone photos save as .heic, its technical container structure, and cross-platform handling."
draft: false
references:
  - title: "ISO/IEC 23008-12:2022 High efficiency coding and media delivery in heterogeneous environments — Part 12: Image File Format (HEIF)"
    url: "https://www.iso.org/standard/83611.html"
  - title: "MPEG Standards — High Efficiency Image File Format Overview"
    url: "https://mpeg.chiariglione.org/standards/mpeg-h/image-file-format"
  - title: "Apple Developer Documentation — Working with HEIF and HEVC"
    url: "https://developer.apple.com/documentation/avfoundation/"
---

If you take a photo with an iPhone or iPad and transfer it to a Windows PC or an older Android device, you will likely notice that the file does not end in `.jpg`, but in `.heic`. Many legacy image viewers display an error stating that the file cannot be opened.

What is a HEIC file, why did Apple transition to it, and how does it deliver double the compression efficiency of standard JPEG files?

## The Difference Between HEIF and HEIC

To understand the format, we must distinguish between the container and the file extension:

- **HEIF (High Efficiency Image File Format):** Standardized by the Moving Picture Experts Group (MPEG) under **ISO/IEC 23008-12**, HEIF is a versatile multimedia container derived from the ISOBMFF (ISO Base Media File Format).
- **HEIC (High Efficiency Image Container):** HEIC is the specific file extension used when a HEIF container encapsulates images encoded with the **HEVC (H.265)** video compression standard. Apple adopted HEIC in iOS 11 and macOS High Sierra in 2017.

Because HEIF is a container rather than just a flat image stream, a single `.heic` file can store:
1. Individual high-resolution still images.
2. Image bursts and sequential photo captures.
3. Auxiliary data streams, such as depth maps for Portrait Mode.
4. Alpha transparency channels.
5. Audio and video fragments (used to generate Apple's Live Photos).

## How HEIC Achieves Superior Compression

Standard JPEG technology relies on the Discrete Cosine Transform (DCT) operating on rigid 8x8 pixel blocks—a mathematical approach established in 1992. 

In contrast, HEIC uses **High Efficiency Video Coding (H.265 / HEVC)** intra-prediction algorithms:
- **Variable Block Sizes:** Instead of fixed 8x8 blocks, HEVC evaluates coding tree units (CTUs) ranging from 4x4 up to 64x64 pixels. This allows flat areas (such as a clear blue sky) to be compressed as large blocks with virtually zero overhead, while complex textures (such as foliage or text) receive high-granularity sub-blocks.
- **Advanced Directional Prediction:** The encoder predicts pixel patterns in 35 different angular directions, dramatically reducing redundant data.
- **Higher Color Bit Depth:** While baseline JPEG is limited to 8-bit color per channel, HEVC-based HEIC commonly supports 10-bit color (and higher bit depths in extended profiles), reducing color banding in skies and smooth gradients.

Because of intra-frame prediction and larger variable block sizes, Apple and MPEG documentation describe HEIF/HEIC as capable of storing images at roughly half the file size of comparable baseline JPEGs—though actual savings vary with scene detail, encoder quality settings, and whether Live Photo video or depth maps are bundled inside the container.

## HEIC vs. JPEG: Direct Feature Comparison

| Specification | HEIC (HEIF / H.265) | JPEG (JFIF) |
| :--- | :--- | :--- |
| **Release Year** | 2017 (Apple iOS 11 adoption; ISO standard 2015) | 1992 |
| **Underlying Standard** | ISO/IEC 23008-12 | ISO/IEC 10918-1 |
| **Color Bit Depth** | 8-bit, 10-bit (common HDR), and extended profiles | 8-bit color |
| **Compression Efficiency** | Substantially smaller at comparable perceptual quality | Baseline (larger files for equal detail) |
| **Multiple Images in One File** | Yes (Bursts, Live Photos) | No |
| **Stores Depth Maps** | Yes (Portrait metadata) | No |
| **Compatibility** | Modern OS & devices (older Windows/tools may require codecs) | Broad support across legacy and modern systems |

## How to Open HEIC Photos on Windows

By default, older installations of Windows 10 and Windows 11 cannot decode HEVC video streams without an installed codec. To view HEIC files on Windows:

1. **Install Official Microsoft Codecs:**
   - Install the **HEIF Image Extensions** from the Microsoft Store (Free).
   - Install the **HEVC Video Extensions** from the Microsoft Store (nominal fee or OEM version).
   Once installed, the default Windows Photos app and Windows File Explorer will display HEIC thumbnails and full-resolution images seamlessly.
2. **Use Free Offline Desktop Viewers:**
   - Applications like **CopyTrans HEIC for Windows**, **IrfanView**, or **VLC Media Player** can decode and display HEIC files immediately without requiring Microsoft Store purchases.

## How to Stop Your iPhone from Taking HEIC Photos

If you regularly transfer photos to legacy computers and prefer universal JPEG compatibility over storage savings, you can configure your iPhone to save photos as JPEG automatically:

1. Open your iPhone **Settings**.
2. Scroll down and tap **Camera**.
3. Tap **Formats**.
4. Select **Most Compatible** (saves as JPEG/H.264) instead of **High Efficiency** (saves as HEIC/H.265).

Alternatively, you can keep High Efficiency enabled on your phone and instruct iOS to convert photos to JPEG automatically when transferring to a PC: go to `Settings > Photos`, scroll to the bottom, and under *Transfer to Mac or PC*, select **Automatic**. For web delivery or camera preservation, compare HEIC with [WEBP](/guides/what-is-a-webp-file/), [AVIF](/guides/what-is-an-avif-file/), and [RAW image files](/guides/what-is-a-raw-image-file/).
