import { useState, useCallback } from "react";
import { theme } from "../theme";
import { S } from "../styles";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "../components/ui/FadeIn";
import { NeonButton } from "../components/ui/NeonButton";
import { ContinueButton } from "../components/ui/ContinueButton";
import { StepLoader } from "../components/StepLoader";
import { DataTable } from "../components/DataTable";
import { useStepProgress } from "../hooks/useStepProgress";
import CONFIG from "../config";

const EXTRACT_STEPS = [
  "Uploading files...",
  "Running OCR on documents...",
  "Extracting contact details...",
  "Deduplicating results...",
];

export function UploadPage({ extractedContacts, onExtracted, onAdvance }) {
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const { currentStep, start, finish, reset } = useStepProgress(
    EXTRACT_STEPS.length,
    3000,
  );

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = Array.from(e.dataTransfer.files).filter(
      (f) => f.type === "application/pdf" || f.type.startsWith("image/"),
    );
    setFiles((prev) => [...prev, ...dropped]);
  }, []);

  const handleFileSelect = (e) => {
    setFiles((prev) => [...prev, ...Array.from(e.target.files)]);
    e.target.value = "";
  };

  const removeFile = (idx) =>
    setFiles((prev) => prev.filter((_, i) => i !== idx));

  const handleExtract = async () => {
    if (files.length === 0) return;
    const fileCount = files.length;
    setLoading(true);
    setError(null);
    setSuccessMsg(null);
    start();

    const formData = new FormData();
    files.forEach((f) => formData.append("conference_files", f));

    try {
      const res = await fetch(CONFIG.EXTRACTION_WEBHOOK, {
        method: "POST",
        mode: "cors",
        body: formData,
      });
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      const json = await res.json();
      finish();
      const contacts = Array.isArray(json)
        ? json
        : json.contacts || json.data || [];
      onExtracted(contacts);
      setSuccessMsg(
        `Successfully extracted ${contacts.length} contact${contacts.length !== 1 ? "s" : ""} from ${fileCount} file${fileCount !== 1 ? "s" : ""}`,
      );
      setFiles([]);
    } catch (err) {
      reset();
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const EXTRACT_COLS = [
    { key: "name", label: "Name" },
    { key: "title", label: "Title" },
    { key: "company", label: "School Name" },
    { key: "location", label: "Location" },
  ];

  return (
    <div>
      <FadeIn>
      <div style={{ marginBottom: 28 }}>
        <div style={S.pageTitle}>Upload &amp; Extract</div>
        <div style={S.pageDesc}>
          Upload conference attendee PDFs or screenshots. The pipeline will OCR
          and extract contact details automatically.
        </div>
      </div>
      </FadeIn>

      {error && <div style={S.errorBar}>⚠ {error}</div>}

      {loading && (
        <StepLoader
          steps={EXTRACT_STEPS}
          currentStep={currentStep}
          title="Extraction in Progress"
        />
      )}

      {!loading && (
        <div style={S.card}>
          <div
            style={{
              border: `2px dashed ${isDragging ? theme.accent : "rgba(59,130,246,0.35)"}`,
              borderRadius: 12,
              padding: "52px 24px",
              textAlign: "center",
              cursor: "pointer",
              transition: "border-color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease",
              background: isDragging ? theme.accentGlow : "rgba(10,10,20,0.35)",
              boxShadow: isDragging
                ? "0 0 0 4px rgba(59,130,246,0.18), 0 0 40px rgba(59,130,246,0.35)"
                : undefined,
              animation: isDragging ? "none" : "dropPulse 3s ease-in-out infinite",
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => document.getElementById("fileInput").click()}
          >
            <div style={{ fontSize: 32, marginBottom: 12 }}>📎</div>
            <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 6 }}>
              Drop files here or click to browse
            </div>
            <div style={{ fontSize: 13, color: theme.textDim }}>
              PDF, PNG, JPG, JPEG supported
            </div>
            <input
              id="fileInput"
              type="file"
              multiple
              accept=".pdf,.png,.jpg,.jpeg"
              style={{ display: "none" }}
              onChange={handleFileSelect}
            />
          </div>

          {files.length > 0 && (
            <div style={{ marginTop: 20 }}>
              <div
                style={{
                  fontSize: 11,
                  color: theme.textDim,
                  marginBottom: 10,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                {files.length} file{files.length !== 1 ? "s" : ""} selected
              </div>
              <div style={{ display: "flex", flexWrap: "wrap" }}>
                <AnimatePresence>
                {files.map((f, i) => (
                  <motion.div
                    key={f.name + i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2 }}
                    style={S.fileChip}
                  >
                    {f.type === "application/pdf" ? "📄" : "🖼️"} {f.name}
                    <span
                      style={{
                        cursor: "pointer",
                        opacity: 0.5,
                        marginLeft: 4,
                      }}
                      onClick={() => removeFile(i)}
                    >
                      ✕
                    </span>
                  </motion.div>
                ))}
                </AnimatePresence>
              </div>
              <NeonButton
                onClick={handleExtract}
                style={{ marginTop: 16 }}
              >
                Extract Contacts from {files.length} file
                {files.length !== 1 ? "s" : ""}
              </NeonButton>
            </div>
          )}
        </div>
      )}

      {extractedContacts.length > 0 && !loading && (
        <>
          <div style={S.successBar}>
            ✓{" "}
            {successMsg ||
              `${extractedContacts.length} contact${extractedContacts.length !== 1 ? "s" : ""} extracted — proceed to Apollo Enrichment`}
          </div>
          {onAdvance && (
            <ContinueButton
              label="Continue to Apollo Enrichment"
              onClick={onAdvance}
            />
          )}
          <DataTable
            columns={EXTRACT_COLS}
            data={extractedContacts}
            emptyMsg="No contacts extracted yet"
          />
        </>
      )}

      {extractedContacts.length === 0 && !loading && files.length === 0 && (
        <div
          style={{
            ...S.card,
            textAlign: "center",
            padding: 40,
            color: theme.textDim,
          }}
        >
          No contacts extracted yet — upload files above to get started
        </div>
      )}
    </div>
  );
}
