import React, { useState, useRef } from "react";
import { UploadCloud, ScanLine } from "lucide-react";

export default function ImageUploader({ onClassify, loading }) {
  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef(null);

  const handleFile = (selectedFile) => {
    if (!selectedFile) return;
    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    handleFile(e.dataTransfer.files[0]);
  };

  return (
    <div className="card p-6">
      <p className="label-eyebrow mb-3">Step 1 — Upload</p>
      <div
        onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current.click()}
        className={`rounded-card p-8 text-center cursor-pointer transition-colors border-2 border-dashed ${
          dragActive ? "border-moss bg-moss-light" : "border-mist hover:border-moss/50"
        }`}
      >
        {preview ? (
          <img src={preview} alt="Waste item preview" className="max-h-64 mx-auto rounded-card object-contain" />
        ) : (
          <div className="flex flex-col items-center gap-2 text-ink/60">
            <UploadCloud className="w-9 h-9 text-moss" />
            <p className="font-medium text-ink">Drag and drop a waste image</p>
            <p className="text-sm">or click to browse — JPEG, PNG, or WEBP, up to 5MB</p>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => handleFile(e.target.files[0])}
        />
      </div>

      <button
        disabled={!file || loading}
        onClick={() => onClassify(file)}
        className="btn-primary mt-4 w-full flex items-center justify-center gap-2"
      >
        <ScanLine className="w-4 h-4" />
        {loading ? "Analyzing image…" : "Classify waste"}
      </button>
    </div>
  );
}
