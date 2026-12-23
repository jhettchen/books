// Shows a cover in 1-bit: pure black and white dots, using the Atkinson
// dithering of the early Macintosh. The color image stays underneath and
// appears on hover (see .cover in style.css). The image must sit in a .cover box.

function dither(img) {
  const frame = img.parentElement;
  let canvas = null;

  function draw() {
    const box = img.getBoundingClientRect();
    const width = Math.ceil(box.width);
    const height = Math.ceil(box.height);
    if (!width || !height || !img.naturalWidth) return;
    if (canvas && canvas.width === width && canvas.height === height) return;

    try {
      const next = ditheredCanvas(img, width, height);
      if (canvas) canvas.remove();
      canvas = next;
      frame.appendChild(canvas);
    } catch {
      // Pixels can't be read when the page is opened as a file: keep the color cover.
    }
  }

  function start() {
    draw();
    frame.classList.add("ready");
    new ResizeObserver(draw).observe(img);
  }

  img.addEventListener("load", start, { once: true });
  img.addEventListener("error", () => frame.classList.add("ready"), { once: true });
}

function ditheredCanvas(img, width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  canvas.setAttribute("aria-hidden", "true");

  // Fill the canvas the way object-fit: cover does.
  const context = canvas.getContext("2d", { willReadFrequently: true });
  const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
  const w = img.naturalWidth * scale;
  const h = img.naturalHeight * scale;
  context.imageSmoothingQuality = "high";
  context.drawImage(img, (width - w) / 2, (height - h) / 2, w, h);

  const image = context.getImageData(0, 0, width, height);
  const gray = sharpen(stretchContrast(toGray(image.data)), width, height);
  atkinson(gray, width, height);
  gray.forEach((value, i) => {
    image.data.fill(value, i * 4, i * 4 + 3);
    image.data[i * 4 + 3] = 255;
  });
  context.putImageData(image, 0, 0);
  return canvas;
}

function toGray(data) {
  const gray = new Float32Array(data.length / 4);
  for (let i = 0; i < gray.length; i++) {
    gray[i] = 0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2];
  }
  return gray;
}

// Spreads the grays from black to white. Nearly flat covers, such as plain
// cloth, are left alone, since stretching them only brings out noise.
function stretchContrast(gray) {
  const sorted = gray.slice().sort();
  const low = sorted[Math.floor(sorted.length * 0.01)];
  const high = sorted[Math.floor(sorted.length * 0.99)];
  if (high - low < 50) return gray;
  return gray.map(value => Math.min(255, Math.max(0, ((value - low) / (high - low)) * 255)));
}

// Keeps small lettering readable.
function sharpen(gray, width, height) {
  const at = (x, y) =>
    gray[Math.min(height - 1, Math.max(0, y)) * width + Math.min(width - 1, Math.max(0, x))];
  return gray.map((value, i) => {
    const x = i % width;
    const y = Math.floor(i / width);
    const blurred =
      (at(x - 1, y - 1) + at(x + 1, y - 1) + at(x - 1, y + 1) + at(x + 1, y + 1) +
        2 * (at(x, y - 1) + at(x - 1, y) + at(x + 1, y) + at(x, y + 1)) +
        4 * value) / 16;
    return Math.min(255, Math.max(0, value + 1.3 * (value - blurred)));
  });
}

// Turns each pixel black or white and passes most of the error to its neighbors.
function atkinson(gray, width, height) {
  const neighbors = [[1, 0], [2, 0], [-1, 1], [0, 1], [1, 1], [0, 2]];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      const value = gray[i] > 127.5 ? 255 : 0;
      const error = (gray[i] - value) / 8;
      gray[i] = value;
      for (const [dx, dy] of neighbors) {
        if (x + dx >= 0 && x + dx < width && y + dy < height) {
          gray[(y + dy) * width + x + dx] += error;
        }
      }
    }
  }
}
