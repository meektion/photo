# Photo Breakout

A browser-based portrait segmentation and grid-breakout editor. Select photos, let MediaPipe segment the portrait locally in the browser, adjust the grid and mask, and export a PNG.

## Features

- Local portrait segmentation with MediaPipe SelfieMulticlass.
- Adjustable horizontal and vertical grid counts, line width, and frame inset.
- Brush-based mask refinement.
- Import multiple photos and switch between local history entries.
- Export the result as PNG.
- Keep editing history in the current browser.

## Privacy and assets

Photos and masks are processed in the browser. This project does not configure a photo-upload server. The segmentation model and MediaPipe runtime are included in the deployed project and are loaded from the current deployment. History is stored locally in the browser and is removed when site data is cleared.

## Local development

Requires Node.js and npm.

```bash
npm ci
npm run dev
```

Run checks and build:

```bash
npm run check
```

## Deployment

The project uses Wrangler. Configure the Worker name and your Cloudflare account settings before deployment.

## Technology and model license

- Vanilla HTML, CSS, and JavaScript.
- MediaPipe Tasks Vision `0.10.32`.
- The MediaPipe SelfieMulticlass model and MediaPipe runtime are licensed under Apache License 2.0. See `public/model/SOURCE.txt` and `public/model/APACHE-2.0.txt`.

Repository: https://github.com/meektion/photo
