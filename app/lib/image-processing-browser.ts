const MAX_IMAGE_DIMENSION = 600;

function getCanvasContext(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Canvas 2D context is not available.");
  }

  return context;
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
        return;
      }

      reject(new Error(`Cannot read file "${file.name}" as data URL.`));
    };

    reader.onerror = () => {
      reject(reader.error ?? new Error(`Cannot read file "${file.name}".`));
    };

    reader.readAsDataURL(file);
  });
}

export function loadImageData(src: string): Promise<ImageData> {
  return new Promise((resolve, reject) => {
    const image = new Image();

    image.onload = () => {
      const canvas = document.createElement("canvas");
      const scale = Math.min(
        1,
        MAX_IMAGE_DIMENSION / Math.max(image.width, image.height)
      );
      const width = Math.max(1, Math.round(image.width * scale));
      const height = Math.max(1, Math.round(image.height * scale));

      canvas.width = width;
      canvas.height = height;

      const context = getCanvasContext(canvas);

      context.drawImage(image, 0, 0, width, height);
      resolve(context.getImageData(0, 0, width, height));
    };

    image.onerror = () => {
      reject(new Error("Cannot load selected image."));
    };

    image.src = src;
  });
}

export function imageDataToDataUrl(imageData: ImageData): string {
  const canvas = document.createElement("canvas");

  canvas.width = imageData.width;
  canvas.height = imageData.height;

  const context = getCanvasContext(canvas);

  context.putImageData(imageData, 0, 0);

  return canvas.toDataURL("image/png");
}

export function downloadDataUrl(dataUrl: string, fileName: string): void {
  const link = document.createElement("a");

  link.href = dataUrl;
  link.download = fileName;
  link.click();
}
