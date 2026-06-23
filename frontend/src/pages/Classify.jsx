import React, { useState } from "react";
import ImageUploader from "../components/classification/ImageUploader";
import ResultCard from "../components/classification/ResultCard";
import { classifyImage } from "../services/wasteService";

export default function Classify() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleClassify = async (file) => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await classifyImage(file);
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.message || "Classification failed. Please try a different image.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <p className="label-eyebrow mb-2">Image classification</p>
      <h1 className="text-3xl mb-8">What is this waste?</h1>

      <div className="grid md:grid-cols-2 gap-6 items-start">
        <ImageUploader onClassify={handleClassify} loading={loading} />

        {error && <p className="text-sm text-clay md:col-span-2">{error}</p>}

        {result ? (
          <ResultCard result={result} />
        ) : (
          !loading && (
            <div className="card p-6 text-sm text-ink/45 flex items-center justify-center min-h-[200px] text-center">
              Your classification result will appear here.
            </div>
          )
        )}
      </div>
    </div>
  );
}
