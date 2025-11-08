import React, { useState } from "react";
import { uploadPDF } from "./api";
import ResultDisplay from "./components/ResultDisplay";

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return alert("Please select a PDF first!");
    setLoading(true);
    try {
      const response = await uploadPDF(file);
      setResult(response);
    } catch (error) {
      alert("Upload failed. Check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-primary/10 to-accent/10">
      <div className="bg-surface shadow-lg rounded-2xl p-8 max-w-2xl w-full text-center">
        <h1 className="text-3xl font-bold text-primary mb-4">PDF Quiz Generator</h1>
        <p className="text-gray-600 mb-6">Upload a PDF to generate a summary and quiz automatically.</p>

        <div className="flex flex-col items-center gap-3">
          <input
            type="file"
            accept="application/pdf"
            onChange={handleFileChange}
            className="p-2 border-2 border-dashed border-primary rounded-lg cursor-pointer w-full text-sm"
          />
          <button
            onClick={handleUpload}
            disabled={loading}
            className="bg-primary text-white font-semibold py-2 px-6 rounded-lg hover:bg-secondary transition-all duration-300"
          >
            {loading ? "Processing..." : "Upload & Generate"}
          </button>
        </div>

        {result && <ResultDisplay summary={result.summary} quiz={result.quiz} />}
      </div>
    </div>
  );
}

export default App;
