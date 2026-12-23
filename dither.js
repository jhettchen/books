// Shows a cover in 1-bit dots, using the Atkinson dithering of the early
// Macintosh: black and white at first, and in color on hover, where red, green
// and blue are each fully on or off (see .cover in style.css). The image must
// sit in a .cover box.

function dither(img) {
  const frame = img.parentElement;
  let canvases = [];

  function draw() {
    const box = img.getBoundingClientRect();
    const width = Math.ceil(box.width);
    const height = Math.ceil(box.height);
    if (!width || !height || !img.naturalWidth) return;
    if (canvases[0]?.width === width && canvases[0].height === height) return;

    try {
      const next = ditheredCanvases(img, width, height);
      canvases.forEach(canvas => canvas.remove());
      canvases = next;
      frame.append(...canvases);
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

// Returns the cover in black and white dots, on top of one in color dots.
// Touch screens can't hover, so they skip the color one.
function ditheredCanvases(img, width, height) {
  const canvas = newCanvas(width, height);

  // Fill the canvas the way object-fit: cover does.
  const context = canvas.getContext("2d", { willReadFrequently: true });
  const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
  const w = img.naturalWidth * scale;
  const h = img.naturalHeight * scale;
  context.imageSmoothingQuality = "high";
  context.drawImage(img, (width - w) / 2, (height - h) / 2, w, h);

  const { data } = context.getImageData(0, 0, width, height);
  const channels = [0, 1, 2].map(c => Float32Array.from({ length: width * height }, (_, i) => data[i * 4 + c]));
  const gray = channels[0].map((red, i) => 0.299 * red + 0.587 * channels[1][i] + 0.114 * channels[2][i]);
  const stretch = contrastStretch(gray);
  const dots = values => atkinson(sharpen(values.map(stretch), width, height), width, height);

  const black = dots(gray);
  const mono = paint(canvas, [black, black, black]);
  mono.className = "mono";
  if (!matchMedia("(hover: hover)").matches) return [mono];
  return [paint(newCanvas(width, height), channels.map(dots)), mono];
}

function newCanvas(width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  canvas.setAttribute("aria-hidden", "true");
  return canvas;
}

function paint(canvas, [red, green, blue]) {
  const context = canvas.getContext("2d");
  const image = context.createImageData(canvas.width, canvas.height);
  for (let i = 0; i < red.length; i++) {
    image.data.set([red[i], green[i], blue[i], 255], i * 4);
  }
  context.putImageData(image, 0, 0);
  return canvas;
}

// Spreads the tones from black to white. Nearly flat covers, such as plain
// cloth, are left alone, since stretching them only brings out noise.
function contrastStretch(gray) {
  const sorted = gray.slice().sort();
  const low = sorted[Math.floor(sorted.length * 0.01)];
  const high = sorted[Math.floor(sorted.length * 0.99)];
  if (high - low < 50) return value => value;
  return value => Math.min(255, Math.max(0, ((value - low) / (high - low)) * 255));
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
  return gray;
}
