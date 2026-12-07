import React from "react";

const ResumeDropzone = ({
  resumeFile,
  isDragging,
  onFileChange,
  onDragOver,
  onDragLeave,
  onDrop,
  onRemoveFile,
}) => {
  return (
    <label
      htmlFor="resume"
      className={`file-dropzone ${isDragging ? "dragging" : ""} ${
        resumeFile ? "has-file" : ""
      }`}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <input
        type="file"
        id="resume"
        name="resume"
        accept=".pdf,.doc,.docx"
        onChange={onFileChange}
      />

      <div className="upload-icon-circle">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
      </div>

      {resumeFile ? (
        <div className="file-preview">
          <p className="dropzone-primary file-selected">{resumeFile.name}</p>
          <button
            type="button"
            className="btn-remove-file"
            onClick={onRemoveFile}
          >
            Remove file
          </button>
        </div>
      ) : (
        <>
          <p className="dropzone-primary">Click to upload or drag &amp; drop</p>
          <p className="dropzone-secondary">PDF or DOCX (Max 5MB)</p>
        </>
      )}
    </label>
  );
};

export default ResumeDropzone;