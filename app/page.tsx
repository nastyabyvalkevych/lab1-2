"use client";

import { useCallback, useEffect, useState, type ChangeEvent } from "react";

import { CompareTab } from "@/app/components/image-processing/CompareTab";
import { ImageProcessingHeader } from "@/app/components/image-processing/ImageProcessingHeader";
import { ProcessTab } from "@/app/components/image-processing/ProcessTab";
import { Sidebar } from "@/app/components/image-processing/Sidebar";
import { StatsTab } from "@/app/components/image-processing/StatsTab";
import { TabsBar } from "@/app/components/image-processing/TabsBar";
import {
  downloadDataUrl,
  imageDataToDataUrl,
  loadImageData,
  readFileAsDataUrl,
} from "@/app/lib/image-processing-browser";
import {
  computeHistogram,
  computeStats,
  createDefaultParams,
  METHODS,
} from "@/app/lib/image-processing";
import type {
  HistogramData,
  ImageItem,
  ImageStats,
  MethodId,
  MethodParams,
  TabKey,
} from "@/app/types/image-processing";

const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  button { background: none; border: none; }
  img { display: block; }
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: #0f172a; }
  ::-webkit-scrollbar-thumb { background: #334155; border-radius: 3px; }
  input[type="range"] {
    -webkit-appearance: none;
    background: #1e293b;
    height: 4px;
    border-radius: 2px;
    outline: none;
  }
  input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #818cf8;
    cursor: pointer;
  }
`;

function EmptyWorkspace() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        color: "#475569",
        fontSize: 13,
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>📷</div>
        <div>Завантажте зображення для початку роботи</div>
        <div style={{ fontSize: 11, marginTop: 4 }}>
          Підтримуються PNG, JPG, BMP, WebP
        </div>
      </div>
    </div>
  );
}

export default function ImageProcessingLab() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedMethodId, setSelectedMethodId] = useState<MethodId>(
    METHODS[0].id,
  );
  const [params, setParams] = useState<MethodParams>(() =>
    createDefaultParams(METHODS[0]),
  );
  const [processing, setProcessing] = useState(false);
  const [originalStats, setOriginalStats] = useState<ImageStats | null>(null);
  const [processedStats, setProcessedStats] = useState<ImageStats | null>(null);
  const [originalHistogram, setOriginalHistogram] =
    useState<HistogramData | null>(null);
  const [processedHistogram, setProcessedHistogram] =
    useState<HistogramData | null>(null);
  const [processedUrl, setProcessedUrl] = useState<string | null>(null);
  const [tab, setTab] = useState<TabKey>("process");

  const selectedMethod =
    METHODS.find((method) => method.id === selectedMethodId) ?? METHODS[0];
  const selectedImage = images[selectedImageIndex] ?? null;

  const resetProcessedState = useCallback(() => {
    setProcessedUrl(null);
    setOriginalStats(null);
    setProcessedStats(null);
    setOriginalHistogram(null);
    setProcessedHistogram(null);
  }, []);

  useEffect(() => {
    setParams(createDefaultParams(selectedMethod));
  }, [selectedMethod]);

  const handleUpload = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(event.target.files ?? []);

      if (files.length === 0) {
        return;
      }

      try {
        const uploadedImages = await Promise.all(
          files.map(async (file) => ({
            name: file.name,
            src: await readFileAsDataUrl(file),
          })),
        );

        setImages((currentImages) => [...currentImages, ...uploadedImages]);
      } catch (error) {
        console.error(error);
      } finally {
        event.target.value = "";
      }
    },
    [],
  );

  const handleSelectImage = useCallback(
    (index: number) => {
      setSelectedImageIndex(index);
      resetProcessedState();
    },
    [resetProcessedState],
  );

  const handleSelectMethod = useCallback(
    (methodId: MethodId) => {
      setSelectedMethodId(methodId);
      resetProcessedState();
    },
    [resetProcessedState],
  );

  const handleRemoveImage = useCallback(
    (index: number) => {
      const nextImages = images.filter((_, imageIndex) => imageIndex !== index);

      setImages(nextImages);

      if (nextImages.length === 0) {
        setSelectedImageIndex(0);
      } else if (selectedImageIndex > index) {
        setSelectedImageIndex(selectedImageIndex - 1);
      } else if (selectedImageIndex >= nextImages.length) {
        setSelectedImageIndex(nextImages.length - 1);
      }

      resetProcessedState();
    },
    [images, resetProcessedState, selectedImageIndex],
  );

  const handleParamChange = useCallback((key: string, value: number) => {
    setParams((currentParams) => ({
      ...currentParams,
      [key]: value,
    }));
  }, []);

  const handleProcessImage = useCallback(async () => {
    if (!selectedImage) {
      return;
    }

    setProcessing(true);

    try {
      await new Promise((resolve) => window.setTimeout(resolve, 50));

      const imageData = await loadImageData(selectedImage.src);
      const nextOriginalStats = computeStats(imageData);
      const nextOriginalHistogram = computeHistogram(imageData);
      const result = selectedMethod.fn(imageData, params);
      const nextProcessedStats = computeStats(result);
      const nextProcessedHistogram = computeHistogram(result);

      setOriginalStats(nextOriginalStats);
      setProcessedStats(nextProcessedStats);
      setOriginalHistogram(nextOriginalHistogram);
      setProcessedHistogram(nextProcessedHistogram);
      setProcessedUrl(imageDataToDataUrl(result));
    } catch (error) {
      console.error(error);
    } finally {
      setProcessing(false);
    }
  }, [params, selectedImage, selectedMethod]);

  const handleSaveProcessed = useCallback(() => {
    if (!processedUrl) {
      return;
    }

    downloadDataUrl(processedUrl, `processed_${selectedMethod.name}.png`);
  }, [processedUrl, selectedMethod.name]);

  return (
    <div
      style={{
        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
        background: "linear-gradient(145deg, #020617, #0f172a 40%, #1e1b4b)",
        color: "#e2e8f0",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <style>{GLOBAL_STYLES}</style>

      <ImageProcessingHeader onUpload={handleUpload} />

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <Sidebar
          images={images}
          selectedImageIndex={selectedImageIndex}
          selectedMethodId={selectedMethodId}
          methods={METHODS}
          onSelectImage={handleSelectImage}
          onRemoveImage={handleRemoveImage}
          onSelectMethod={handleSelectMethod}
        />

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          <TabsBar activeTab={tab} onTabChange={setTab} />

          <div style={{ flex: 1, overflow: "auto", padding: 16 }}>
            {!selectedImage ? (
              <EmptyWorkspace />
            ) : tab === "process" ? (
              <ProcessTab
                imageSrc={selectedImage.src}
                method={selectedMethod}
                params={params}
                processing={processing}
                processedUrl={processedUrl}
                onParamChange={handleParamChange}
                onProcess={handleProcessImage}
                onSave={handleSaveProcessed}
              />
            ) : tab === "compare" ? (
              <CompareTab
                processedUrl={processedUrl}
                methodName={selectedMethod.name}
                originalHistogram={originalHistogram}
                processedHistogram={processedHistogram}
              />
            ) : (
              <StatsTab
                processedUrl={processedUrl}
                originalStats={originalStats}
                processedStats={processedStats}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
