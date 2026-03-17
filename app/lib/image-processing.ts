import type {
  HistogramData,
  ImageMethod,
  ImageStats,
  MethodParams,
} from "@/app/types/image-processing";

type Pixel = [number, number, number, number];

function getPixel(
  data: Uint8ClampedArray,
  width: number,
  x: number,
  y: number
): Pixel {
  const index = (y * width + x) * 4;

  return [data[index], data[index + 1], data[index + 2], data[index + 3]];
}

function setPixel(
  data: Uint8ClampedArray,
  width: number,
  x: number,
  y: number,
  r: number,
  g: number,
  b: number,
  a = 255
): void {
  const index = (y * width + x) * 4;

  data[index] = r;
  data[index + 1] = g;
  data[index + 2] = b;
  data[index + 3] = a;
}

function clamp(value: number, min = 0, max = 255): number {
  return Math.max(min, Math.min(max, Math.round(value)));
}

function gaussianBlur(imageData: ImageData, radius = 2): ImageData {
  const { width, height, data } = imageData;
  const output = new Uint8ClampedArray(data);
  const sigma = radius / 2 || 1;
  const size = radius * 2 + 1;
  const kernel: number[] = [];
  let sum = 0;

  for (let index = 0; index < size; index += 1) {
    const x = index - radius;
    const value = Math.exp(-(x * x) / (2 * sigma * sigma));

    kernel.push(value);
    sum += value;
  }

  for (let index = 0; index < size; index += 1) {
    kernel[index] /= sum;
  }

  const temp = new Uint8ClampedArray(data);

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      let r = 0;
      let g = 0;
      let b = 0;

      for (let index = 0; index < size; index += 1) {
        const nextX = Math.min(width - 1, Math.max(0, x + index - radius));
        const [pixelR, pixelG, pixelB] = getPixel(data, width, nextX, y);

        r += pixelR * kernel[index];
        g += pixelG * kernel[index];
        b += pixelB * kernel[index];
      }

      setPixel(temp, width, x, y, clamp(r), clamp(g), clamp(b));
    }
  }

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      let r = 0;
      let g = 0;
      let b = 0;

      for (let index = 0; index < size; index += 1) {
        const nextY = Math.min(height - 1, Math.max(0, y + index - radius));
        const [pixelR, pixelG, pixelB] = getPixel(temp, width, x, nextY);

        r += pixelR * kernel[index];
        g += pixelG * kernel[index];
        b += pixelB * kernel[index];
      }

      setPixel(output, width, x, y, clamp(r), clamp(g), clamp(b));
    }
  }

  return new ImageData(output, width, height);
}

function sobelEdge(imageData: ImageData, threshold = 50): ImageData {
  const { width, height, data } = imageData;
  const output = new Uint8ClampedArray(data.length);
  const gray = new Float32Array(width * height);
  const gx = [
    [-1, 0, 1],
    [-2, 0, 2],
    [-1, 0, 1],
  ];
  const gy = [
    [-1, -2, -1],
    [0, 0, 0],
    [1, 2, 1],
  ];

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const [r, g, b] = getPixel(data, width, x, y);

      gray[y * width + x] = 0.299 * r + 0.587 * g + 0.114 * b;
    }
  }

  for (let y = 1; y < height - 1; y += 1) {
    for (let x = 1; x < width - 1; x += 1) {
      let sumX = 0;
      let sumY = 0;

      for (let kernelY = -1; kernelY <= 1; kernelY += 1) {
        for (let kernelX = -1; kernelX <= 1; kernelX += 1) {
          const value = gray[(y + kernelY) * width + (x + kernelX)];

          sumX += value * gx[kernelY + 1][kernelX + 1];
          sumY += value * gy[kernelY + 1][kernelX + 1];
        }
      }

      const magnitude = Math.sqrt(sumX * sumX + sumY * sumY);
      const pixelValue = magnitude > threshold ? 255 : 0;

      setPixel(output, width, x, y, pixelValue, pixelValue, pixelValue, 255);
    }
  }

  return new ImageData(output, width, height);
}

function otsuThreshold(imageData: ImageData): ImageData {
  const { width, height, data } = imageData;
  const output = new Uint8ClampedArray(data.length);
  const histogram = new Array<number>(256).fill(0);
  const total = width * height;

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const [r, g, b] = getPixel(data, width, x, y);
      const gray = Math.round(0.299 * r + 0.587 * g + 0.114 * b);

      histogram[gray] += 1;
    }
  }

  let sumAll = 0;

  for (let index = 0; index < 256; index += 1) {
    sumAll += index * histogram[index];
  }

  let sumBackground = 0;
  let weightBackground = 0;
  let maxVariance = 0;
  let bestThreshold = 0;

  for (let threshold = 0; threshold < 256; threshold += 1) {
    weightBackground += histogram[threshold];

    if (weightBackground === 0) {
      continue;
    }

    const weightForeground = total - weightBackground;

    if (weightForeground === 0) {
      break;
    }

    sumBackground += threshold * histogram[threshold];

    const meanBackground = sumBackground / weightBackground;
    const meanForeground = (sumAll - sumBackground) / weightForeground;
    const variance =
      weightBackground *
      weightForeground *
      (meanBackground - meanForeground) *
      (meanBackground - meanForeground);

    if (variance > maxVariance) {
      maxVariance = variance;
      bestThreshold = threshold;
    }
  }

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const [r, g, b] = getPixel(data, width, x, y);
      const gray = Math.round(0.299 * r + 0.587 * g + 0.114 * b);
      const pixelValue = gray > bestThreshold ? 255 : 0;

      setPixel(output, width, x, y, pixelValue, pixelValue, pixelValue, 255);
    }
  }

  return new ImageData(output, width, height);
}

function histogramEqualization(imageData: ImageData): ImageData {
  const { width, height, data } = imageData;
  const output = new Uint8ClampedArray(data);
  const total = width * height;
  const histogram = new Array<number>(256).fill(0);

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const [r, g, b] = getPixel(data, width, x, y);
      const gray = Math.round(0.299 * r + 0.587 * g + 0.114 * b);

      histogram[gray] += 1;
    }
  }

  const cdf = new Array<number>(256);
  cdf[0] = histogram[0];

  for (let index = 1; index < 256; index += 1) {
    cdf[index] = cdf[index - 1] + histogram[index];
  }

  const cdfMin = cdf.find((value) => value > 0) ?? 0;
  const denominator = total - cdfMin || 1;
  const map = new Array<number>(256);

  for (let index = 0; index < 256; index += 1) {
    map[index] = Math.round(((cdf[index] - cdfMin) / denominator) * 255);
  }

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const [r, g, b] = getPixel(data, width, x, y);
      const gray = Math.round(0.299 * r + 0.587 * g + 0.114 * b);
      const ratio = gray > 0 ? map[gray] / gray : 1;

      setPixel(
        output,
        width,
        x,
        y,
        clamp(r * ratio),
        clamp(g * ratio),
        clamp(b * ratio),
        255
      );
    }
  }

  return new ImageData(output, width, height);
}

function medianFilter(imageData: ImageData, radius = 1): ImageData {
  const { width, height, data } = imageData;
  const output = new Uint8ClampedArray(data);

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const redValues: number[] = [];
      const greenValues: number[] = [];
      const blueValues: number[] = [];

      for (let kernelY = -radius; kernelY <= radius; kernelY += 1) {
        for (let kernelX = -radius; kernelX <= radius; kernelX += 1) {
          const nextX = Math.min(width - 1, Math.max(0, x + kernelX));
          const nextY = Math.min(height - 1, Math.max(0, y + kernelY));
          const [r, g, b] = getPixel(data, width, nextX, nextY);

          redValues.push(r);
          greenValues.push(g);
          blueValues.push(b);
        }
      }

      redValues.sort((left, right) => left - right);
      greenValues.sort((left, right) => left - right);
      blueValues.sort((left, right) => left - right);

      const middleIndex = Math.floor(redValues.length / 2);

      setPixel(
        output,
        width,
        x,
        y,
        redValues[middleIndex],
        greenValues[middleIndex],
        blueValues[middleIndex],
        255
      );
    }
  }

  return new ImageData(output, width, height);
}

export function computeHistogram(imageData: ImageData): HistogramData {
  const { width, height, data } = imageData;
  const rHist = new Array<number>(256).fill(0);
  const gHist = new Array<number>(256).fill(0);
  const bHist = new Array<number>(256).fill(0);
  const lumHist = new Array<number>(256).fill(0);

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const [r, g, b] = getPixel(data, width, x, y);

      rHist[r] += 1;
      gHist[g] += 1;
      bHist[b] += 1;
      lumHist[Math.round(0.299 * r + 0.587 * g + 0.114 * b)] += 1;
    }
  }

  return { rHist, gHist, bHist, lumHist };
}

export function computeStats(imageData: ImageData): ImageStats {
  const { width, height, data } = imageData;
  const total = width * height;
  let sumR = 0;
  let sumG = 0;
  let sumB = 0;
  let sumLum = 0;
  const luminanceValues: number[] = [];

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const [r, g, b] = getPixel(data, width, x, y);
      const luminance = 0.299 * r + 0.587 * g + 0.114 * b;

      sumR += r;
      sumG += g;
      sumB += b;
      sumLum += luminance;
      luminanceValues.push(luminance);
    }
  }

  const meanLum = sumLum / total;
  let variance = 0;

  for (const luminance of luminanceValues) {
    variance += (luminance - meanLum) ** 2;
  }

  variance /= total;

  const histogram = new Array<number>(256).fill(0);

  for (const luminance of luminanceValues) {
    histogram[Math.round(luminance)] += 1;
  }

  let entropy = 0;

  for (let index = 0; index < 256; index += 1) {
    if (histogram[index] === 0) {
      continue;
    }

    const probability = histogram[index] / total;

    entropy -= probability * Math.log2(probability);
  }

  return {
    meanR: (sumR / total).toFixed(1),
    meanG: (sumG / total).toFixed(1),
    meanB: (sumB / total).toFixed(1),
    meanLum: meanLum.toFixed(1),
    stdDev: Math.sqrt(variance).toFixed(1),
    entropy: entropy.toFixed(2),
    width,
    height,
  };
}

export function createDefaultParams(method: ImageMethod): MethodParams {
  return method.params.reduce<MethodParams>((accumulator, param) => {
    accumulator[param.key] = param.defaultValue;

    return accumulator;
  }, {});
}

export const METHODS: ImageMethod[] = [
  {
    id: "gaussian",
    name: "Гаусів фільтр",
    category: "Фільтрація",
    desc: "Згортка з гаусовим ядром для згладжування",
    params: [
      {
        key: "radius",
        label: "Радіус",
        min: 1,
        max: 10,
        defaultValue: 2,
        step: 1,
      },
    ],
    fn: (imageData, params) => gaussianBlur(imageData, params.radius ?? 2),
  },
  {
    id: "median",
    name: "Медіанний фільтр",
    category: "Фільтрація",
    desc: "Заміна пікселя медіаною оточення для усунення шуму",
    params: [
      {
        key: "radius",
        label: "Радіус",
        min: 1,
        max: 5,
        defaultValue: 1,
        step: 1,
      },
    ],
    fn: (imageData, params) => medianFilter(imageData, params.radius ?? 1),
  },
  {
    id: "sobel",
    name: "Фільтр Собеля",
    category: "Контурний аналіз",
    desc: "Виділення контурів на основі градієнтів яскравості",
    params: [
      {
        key: "threshold",
        label: "Поріг",
        min: 10,
        max: 200,
        defaultValue: 50,
        step: 5,
      },
    ],
    fn: (imageData, params) => sobelEdge(imageData, params.threshold ?? 50),
  },
  {
    id: "otsu",
    name: "Метод Оцу",
    category: "Сегментація",
    desc: "Автоматичне визначення порогу бінаризації",
    params: [],
    fn: (imageData) => otsuThreshold(imageData),
  },
  {
    id: "histEq",
    name: "Гістограмне вирівнювання",
    category: "Гістограмна корекція",
    desc: "Розподіл яскравості для покращення контрасту",
    params: [],
    fn: (imageData) => histogramEqualization(imageData),
  },
];
