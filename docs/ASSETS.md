# Images and files

All files go in `public/` unless noted. Every one has a defined owner in the
code, so replacing a file never means editing JSX.

| File | Size | Format | Where it appears | Notes |
| --- | --- | --- | --- | --- |
| `subham-bhattacharya-resume.pdf` | A4, 1 page | PDF | /resume (view and download), and the download link on the home page | Replace in place — keep the name, so links already shared still work. Downloads save as `Subham_Bhattacharya_Resume.pdf` (`resume.filename` in `site.ts`, plus a `Content-Disposition` header in `_headers`). |
| `resume-preview.webp` | 960 × 1358 | WebP | /resume | Page one of the PDF. Regenerate whenever the PDF changes (below). |
| `portrait.jpg` | 900 × 900 | JPEG | Master copy; not shown on the site | Square crop, face in the upper third. Metadata stripped. The two below are made from it. |
| `portrait-400.jpg` | 400 × 400 | JPEG | Home page, About page, the link-preview card, JSON-LD | Every portrait on the site is this file. |
| `portrait-square.jpg` | 800 × 800 | JPEG | Reuse on LinkedIn / GitHub | Same crop. |
| `src/app/icon.png`, `src/app/apple-icon.png` | 512², 180² | PNG | Browser tab, iOS home screen | A plain "SB" monogram, white on `#171717`. Next.js wires up the `<link>` tags. |

Not needed: an OpenGraph image. It is generated at build time from
`src/app/opengraph-image.tsx` (the portrait, name, role and headline), so it can
never drift out of sync with the copy.

## Updating the résumé

1. Copy the new PDF over `public/subham-bhattacharya-resume.pdf`.
2. Render page one and convert it (macOS; `sharp` is already installed):

   ```bash
   qlmanage -t -s 1700 -o /tmp public/subham-bhattacharya-resume.pdf
   node -e 'require("sharp")("/tmp/subham-bhattacharya-resume.pdf.png").flatten({background:"#fff"}).resize({width:960}).webp({quality:78,effort:6}).toFile("public/resume-preview.webp")'
   ```

3. In `src/content/site.ts`, bump `resume.updated` (and `previewHeight` if the
   page size changed). The file size on /resume is read at build time.

## Updating the portrait

Crop to a square with the face in the upper third, then strip metadata and
compress — `sharp` drops EXIF (including GPS) by default:

```bash
node -e 'require("sharp")("photo.jpg").rotate().resize(900,900).jpeg({quality:82,mozjpeg:true,progressive:true}).toFile("public/portrait.jpg")'
sips -Z 400 public/portrait.jpg --out public/portrait-400.jpg
```

## Adding screenshots to a case study

1. Put the files in `public/`.
2. Import `next/image` in `src/app/projects/[slug]/page.tsx`.
3. Render below the relevant `<Section>`, with `sizes` set and real `alt` text
   describing what the screen shows — not "screenshot of OrderFlow".
