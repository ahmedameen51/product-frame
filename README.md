# Product Frame

An early-stage AI-assisted image preparation prototype for Ahmed Ameen. No public adoption or contributor history is claimed.

Open index.html in a modern browser. Choose up to 20 PNG/JPEG/WebP files, an output canvas, fit/crop mode and background. Create previews and download each PNG individually. No installation, account, external dependencies or uploads.

Output sizes: 1080x1080, 1080x1350, 1080x1920. Limits: 20 MB/file, 40 megapixels. Large files can consume significant memory during decoding. Transparency is flattened onto the background. Animation is not preserved. No background removal, ZIP export, text overlays or smart subject detection.

Run `node test.cjs` for geometry checks. Run `node --check app.js` for syntax validation. Browser interaction and actual export downloads still require manual testing before release.

To publish: create a public GitHub repository named product-frame under your own account and upload these files. Keep the private application draft outside the repository. Publication alone does not establish sponsorship eligibility.

Contributing: report reproducible issues with browser version and expected behavior. Do not share private client photos. Small pull requests with clear examples are welcome after publication.

Planned work, not implemented: Arabic interface, batch ZIP export, broader browser testing.

License: MIT. Initial prototype generated with AI assistance.
