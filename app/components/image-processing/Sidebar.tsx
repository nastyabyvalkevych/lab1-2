/* eslint-disable @next/next/no-img-element */

import type {
  ImageItem,
  ImageMethod,
  MethodId,
} from "@/app/types/image-processing";

type SidebarProps = {
  images: ImageItem[];
  selectedImageIndex: number;
  selectedMethodId: MethodId;
  methods: ImageMethod[];
  onSelectImage: (index: number) => void;
  onRemoveImage: (index: number) => void;
  onSelectMethod: (methodId: MethodId) => void;
};

export function Sidebar({
  images,
  selectedImageIndex,
  selectedMethodId,
  methods,
  onSelectImage,
  onRemoveImage,
  onSelectMethod,
}: SidebarProps) {
  return (
    <div
      style={{
        width: 260,
        borderRight: "1px solid #1e293b",
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
        overflow: "auto",
      }}
    >
      <div style={{ padding: 12, borderBottom: "1px solid #1e293b" }}>
        <div
          style={{
            fontSize: 10,
            color: "#64748b",
            marginBottom: 8,
            textTransform: "uppercase",
            letterSpacing: 1,
          }}
        >
          Набір зображень ({images.length})
        </div>
        {images.length === 0 && (
          <div
            style={{
              color: "#475569",
              fontSize: 11,
              padding: "16px 0",
              textAlign: "center",
            }}
          >
            Завантажте зображення для аналізу
          </div>
        )}
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {images.map((image, index) => (
            <button
              key={`${image.name}-${index}`}
              type="button"
              onClick={() => onSelectImage(index)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 8px",
                borderRadius: 6,
                cursor: "pointer",
                background:
                  index === selectedImageIndex ? "#1e293b" : "transparent",
                border:
                  index === selectedImageIndex
                    ? "1px solid #334155"
                    : "1px solid transparent",
                transition: "all 0.15s",
                color: "#e2e8f0",
                textAlign: "left",
              }}
            >
              <img
                src={image.src}
                alt={image.name}
                style={{
                  width: 32,
                  height: 32,
                  objectFit: "cover",
                  borderRadius: 4,
                  flexShrink: 0,
                }}
              />
              <div
                style={{
                  fontSize: 11,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  flex: 1,
                }}
              >
                {image.name}
              </div>
              <span
                onClick={(event) => {
                  event.stopPropagation();
                  onRemoveImage(index);
                }}
                style={{
                  color: "#475569",
                  cursor: "pointer",
                  fontSize: 14,
                  padding: "0 4px",
                }}
              >
                ×
              </span>
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: 12, flex: 1, overflow: "auto" }}>
        <div
          style={{
            fontSize: 10,
            color: "#64748b",
            marginBottom: 8,
            textTransform: "uppercase",
            letterSpacing: 1,
          }}
        >
          Метод обробки
        </div>
        {methods.map((method) => (
          <button
            key={method.id}
            type="button"
            onClick={() => onSelectMethod(method.id)}
            style={{
              width: "100%",
              padding: "8px 10px",
              marginBottom: 4,
              borderRadius: 6,
              cursor: "pointer",
              background:
                method.id === selectedMethodId ? "#1e293b" : "transparent",
              border:
                method.id === selectedMethodId
                  ? "1px solid #4f46e5"
                  : "1px solid transparent",
              transition: "all 0.15s",
              textAlign: "left",
              color: "#e2e8f0",
            }}
          >
            <div
              style={{
                fontSize: 11,
                fontWeight: method.id === selectedMethodId ? 600 : 400,
              }}
            >
              {method.name}
            </div>
            <div style={{ fontSize: 9, color: "#64748b" }}>{method.category}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
