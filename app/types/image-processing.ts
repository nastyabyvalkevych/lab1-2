export type ImageItem = {
  name: string;
  src: string;
};

export type MethodId =
  | "gaussian"
  | "median"
  | "sobel"
  | "otsu"
  | "histEq";

export type TabKey = "process" | "compare" | "stats";

export type MethodParams = Record<string, number>;

export type MethodParam = {
  key: string;
  label: string;
  min: number;
  max: number;
  defaultValue: number;
  step: number;
};

export type HistogramData = {
  rHist: number[];
  gHist: number[];
  bHist: number[];
  lumHist: number[];
};

export type ImageStats = {
  meanR: string;
  meanG: string;
  meanB: string;
  meanLum: string;
  stdDev: string;
  entropy: string;
  width: number;
  height: number;
};

export type ImageMethod = {
  id: MethodId;
  name: string;
  category: string;
  desc: string;
  params: MethodParam[];
  fn: (imageData: ImageData, params: MethodParams) => ImageData;
};
