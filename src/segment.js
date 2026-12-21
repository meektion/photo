const vendorDirectory = new URL('../vendor/', import.meta.url);
const modelPath = new URL('../model/selfie-multiclass.tflite', import.meta.url);
let segmenterPromise;

async function loadSegmenter() {
  const runtime = await import(new URL('vision_bundle.mjs', vendorDirectory));
  const wasm = await runtime.FilesetResolver.forVisionTasks(vendorDirectory.href.replace(/\/$/, ''));
  return runtime.ImageSegmenter.createFromOptions(wasm, {
    baseOptions: {modelAssetPath: modelPath.href, delegate: 'CPU'},
    runningMode: 'IMAGE',
    outputCategoryMask: false,
    outputConfidenceMasks: true,
  });
}

export async function estimatePortrait(image) {
  segmenterPromise ??= loadSegmenter().catch(error => {
    segmenterPromise = undefined;
    throw error;
  });
  const segmenter = await segmenterPromise;
  const working = document.createElement('canvas');
  const scale = Math.min(1, 512 / Math.max(image.naturalWidth, image.naturalHeight));
  working.width = Math.max(1, Math.round(image.naturalWidth * scale));
  working.height = Math.max(1, Math.round(image.naturalHeight * scale));
  working.getContext('2d').drawImage(image, 0, 0, working.width, working.height);

  let matte = null;
  let layers = [];
  // Class order: background, hair, body-skin, face-skin, clothes, accessories.
  // Keep the existing background matte and also preserve the semantic foreground masks.
  segmenter.segment(working, result => {
    const masks = result.confidenceMasks;
    const background = masks?.[0];
    if (!background) throw new Error('Missing background confidence mask');
    const width = background.width;
    const height = background.height;
    const makeMask = (source, invert = false) => {
      const confidence = source.getAsFloat32Array();
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      const pixels = ctx.createImageData(width, height);
      let solidPixels = 0;
      for (let i = 0; i < confidence.length; i++) {
        const value = invert ? 1 - confidence[i] : confidence[i];
        const alpha = Math.max(0, Math.min(1, (value - 0.30) / 0.40));
        pixels.data[i * 4 + 3] = Math.round(255 * alpha);
        if (value >= 0.70) solidPixels++;
      }
      if (solidPixels < confidence.length * 0.002) return null;
      ctx.putImageData(pixels, 0, 0);
      return canvas;
    };
    matte = makeMask(background, true);
    if (!matte) return;
    layers = masks.slice(1).map(mask => makeMask(mask)).map(mask => {
      if (!mask) return null;
      const layer = document.createElement('canvas');
      layer.width = width;
      layer.height = height;
      const ctx = layer.getContext('2d');
      ctx.drawImage(working, 0, 0, width, height);
      ctx.globalCompositeOperation = 'destination-in';
      ctx.drawImage(mask, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      return layer;
    });
  });
  return matte ? {matte, layers} : null;
}
