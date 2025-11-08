import React, { useState } from "react";
import { uploadPDF } from "../api";
import { FaFileUpload } from "react-icons/fa";

function FileUpload({ setResult, setLoading, setError }) {
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a PDF file first.");

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const data = await uploadPDF(file);
      setResult(data);
    } catch (err) {
      setError("Failed to process file. Check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="upload-form">
      <label htmlFor="pdfFile" className="upload-label">
        <FaFileUpload size={24} /> Choose PDF
      </label>
      <input
        type="file"
        id="pdfFile"
        accept=".pdf"
        onChange={(e) => setFile(e.target.files[0])}
        hidden
      />
      {file && <p>Selected: {file.name}</p>}
      <button type="submit" className="upload-btn">Upload & Generate</button>
    </form>
  );
}

export default FileUpload;
