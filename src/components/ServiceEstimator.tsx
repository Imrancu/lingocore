import React, { useState, useRef, useCallback } from "react";
import {
  Upload,
  FileText,
  X,
  Calculator,
  Languages,
  Clock,
  DollarSign,
  Sparkles,
  ArrowRight,
} from "lucide-react";

interface ServiceEstimatorProps {
  onRequestQuote: () => void;
}

const serviceRates: Record<string, { rate: number; unit: string; label: string }> = {
  Translation: { rate: 0.12, unit: "word", label: "Translation" },
  Interpretation: { rate: 85, unit: "hour", label: "Interpretation" },
  "Conference Interpretation": { rate: 120, unit: "hour", label: "Conference Interpretation" },
  "Medical Interpretation": { rate: 95, unit: "hour", label: "Medical Interpretation" },
  "Legal Interpretation": { rate: 100, unit: "hour", label: "Legal Interpretation" },
  Transcription: { rate: 1.5, unit: "minute", label: "Transcription" },
  Subtitling: { rate: 7, unit: "minute", label: "Subtitling" },
  "Dubbing & Voice-over": { rate: 15, unit: "minute", label: "Dubbing & Voice-over" },
  "Multilingual Desktop Publishing": { rate: 5, unit: "page", label: "Multilingual DTP" },
  "Video Remote Interpretation (VRI)": { rate: 75, unit: "hour", label: "VRI" },
};

const urgencyMultipliers: Record<string, number> = {
  "Regular deadline": 1,
  "Priority / Urgent delivery": 1.4,
};

const ServiceEstimator: React.FC<ServiceEstimatorProps> = ({ onRequestQuote }) => {
  const [serviceType, setServiceType] = useState("Translation");
  const [urgency, setUrgency] = useState("Regular deadline");
  const [wordCount, setWordCount] = useState(0);
  const [textContent, setTextContent] = useState("");
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState("");
  const [fileType, setFileType] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [previewContent, setPreviewContent] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const countWords = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  };

  const handleFile = useCallback((file: File) => {
    setFileName(file.name);
    setFileSize((file.size / 1024).toFixed(1) + " KB");
    setFileType(file.type || "document");

    if (file.type.startsWith("text/") || file.name.match(/\.(txt|md|csv|json|xml|html|srt|vtt)$/i)) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = String(e.target?.result || "");
        setTextContent(text);
        setWordCount(countWords(text));
        setPreviewContent(text.slice(0, 500));
      };
      reader.readAsText(file);
    } else {
      // For non-text files, estimate based on file size (rough heuristic)
      const estimatedWords = Math.max(1, Math.round(file.size / 6));
      setWordCount(estimatedWords);
      setPreviewContent(
        `Binary file: ${file.name}\nFormat: ${file.type || "Unknown"}\nSize: ${(file.size / 1024).toFixed(1)} KB\n\nEstimated word count based on file size: ~${estimatedWords} words.\nUpload the document in the quote form for an exact count.`
      );
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleTextChange = (text: string) => {
    setTextContent(text);
    setWordCount(countWords(text));
    setPreviewContent(text.slice(0, 500));
    if (text) {
      setFileName("Pasted text");
      setFileSize(`${countWords(text)} words`);
      setFileType("text/plain");
    } else {
      setFileName("");
      setFileSize("");
      setFileType("");
    }
  };

  const removeFile = () => {
    setFileName("");
    setFileSize("");
    setFileType("");
    setTextContent("");
    setWordCount(0);
    setPreviewContent("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const rateInfo = serviceRates[serviceType];
  const multiplier = urgencyMultipliers[urgency];

  // Calculate estimate
  let estimatedCost = 0;
  let estimatedTime = "";
  let displayUnit = rateInfo.unit;

  if (rateInfo.unit === "word") {
    estimatedCost = wordCount * rateInfo.rate * multiplier;
    if (wordCount <= 500) estimatedTime = "24–48 hours";
    else if (wordCount <= 2000) estimatedTime = "2–4 business days";
    else if (wordCount <= 5000) estimatedTime = "4–7 business days";
    else estimatedTime = "7–14 business days";
  } else if (rateInfo.unit === "page") {
    const pages = Math.max(1, Math.ceil(wordCount / 250));
    estimatedCost = pages * rateInfo.rate * multiplier;
    displayUnit = `page (${pages} est.)`;
    estimatedTime = pages <= 10 ? "2–4 business days" : "5–10 business days";
  } else if (rateInfo.unit === "minute") {
    const minutes = Math.max(1, Math.ceil(wordCount / 150));
    estimatedCost = minutes * rateInfo.rate * multiplier;
    displayUnit = `minute (${minutes} est.)`;
    estimatedTime = minutes <= 30 ? "2–3 business days" : "4–7 business days";
  } else {
    // hour-based
    const hours = Math.max(1, Math.ceil(wordCount / 250));
    estimatedCost = hours * rateInfo.rate * multiplier;
    displayUnit = `hour (${hours} est.)`;
    estimatedTime = hours <= 2 ? "Same day" : "1–3 business days";
  }

  const formattedCost = estimatedCost > 0 ? `$${estimatedCost.toFixed(2)}` : "$0.00";

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-orange-50/40 to-white relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-orange-200/20 rounded-full blur-3xl -z-0" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl -z-0" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block uppercase tracking-wider text-xs font-bold text-orange-600 bg-orange-100/80 px-4 py-1.5 rounded-full mb-3">
            <Sparkles className="w-3 h-3 inline mr-1" />
            Instant Estimator
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-slate-900 leading-tight">
            Estimate your project <span className="text-orange-600">in real time</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Upload a document or paste your text. Get an instant word count, estimated turnaround, and price range — no waiting required.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left: Input Panel */}
          <div className="lg:col-span-3 bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 card-shadow">
            {/* Service + Urgency selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Service Type</label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-orange-500 text-sm font-medium"
                >
                  {Object.entries(serviceRates).map(([key, val]) => (
                    <option key={key} value={key}>
                      {val.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Urgency</label>
                <select
                  value={urgency}
                  onChange={(e) => setUrgency(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-orange-500 text-sm font-medium"
                >
                  <option value="Regular deadline">Regular deadline</option>
                  <option value="Priority / Urgent delivery">Priority / Urgent (+40%)</option>
                </select>
              </div>
            </div>

            {/* Drop zone */}
            <div
              onDrop={handleDrop}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer ${
                isDragging
                  ? "border-orange-500 bg-orange-50 scale-[1.01]"
                  : "border-slate-300 bg-slate-50/50 hover:border-orange-400 hover:bg-orange-50/30"
              }`}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                onChange={handleFileInput}
                accept=".txt,.md,.csv,.json,.xml,.html,.srt,.vtt,.doc,.docx,.pdf,.rtf"
              />
              <div className="w-16 h-16 rounded-2xl bg-orange-100 flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-orange-600" />
              </div>
              <p className="text-sm font-bold text-slate-700 mb-1">
                {isDragging ? "Drop your file here" : "Drag & drop or click to upload"}
              </p>
              <p className="text-xs text-slate-400">
                Supports TXT, DOC, DOCX, PDF, SRT, RTF — or paste text below
              </p>
            </div>

            {/* Text paste area */}
            <div className="mt-4">
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">
                Or paste your text directly
              </label>
              <textarea
                value={textContent}
                onChange={(e) => handleTextChange(e.target.value)}
                placeholder="Paste your content here to get an instant word count and price estimate..."
                rows={4}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-orange-500 text-sm resize-none"
              />
            </div>

            {/* File preview card */}
            {fileName && (
              <div className="mt-4 bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-slate-100">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-5 h-5 text-orange-600" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-800 truncate">{fileName}</p>
                      <p className="text-xs text-slate-400">
                        {fileSize} {fileType && `• ${fileType}`}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={removeFile}
                    className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-red-50 hover:text-red-500 text-slate-400 flex items-center justify-center transition flex-shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                {previewContent && (
                  <div className="px-4 py-3 max-h-32 overflow-y-auto">
                    <p className="text-xs text-slate-500 whitespace-pre-wrap line-clamp-6 font-mono leading-relaxed">
                      {previewContent}
                      {previewContent.length >= 500 && "..."}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Estimate Panel */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {/* Word count card */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
                  <FileText className="w-4 h-4" />
                  Word Count
                </div>
                <div className="text-5xl sm:text-6xl font-black font-serif tabular-nums">
                  {wordCount.toLocaleString()}
                </div>
                <p className="text-slate-400 text-sm mt-2">
                  {wordCount === 0
                    ? "Upload or paste text to begin"
                    : wordCount === 1
                    ? "1 word detected"
                    : `${wordCount.toLocaleString()} words detected`}
                </p>
              </div>
            </div>

            {/* Cost estimate card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 card-shadow flex-1">
              <div className="flex items-center gap-2 text-orange-600 text-xs font-bold uppercase tracking-wider mb-4">
                <Calculator className="w-4 h-4" />
                Estimated Cost
              </div>
              <div className="text-4xl font-black font-serif text-slate-900 tabular-nums mb-1">
                {formattedCost}
              </div>
              <p className="text-xs text-slate-400 mb-5">
                Based on ${rateInfo.rate}/{rateInfo.unit} {urgency !== "Regular deadline" ? "• Urgency surcharge applied" : ""}
              </p>

              {/* Detail rows */}
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500 flex items-center gap-2">
                    <Languages className="w-4 h-4 text-slate-400" />
                    Service
                  </span>
                  <span className="font-semibold text-slate-800">{rateInfo.label}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500 flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-slate-400" />
                    Rate
                  </span>
                  <span className="font-semibold text-slate-800">
                    ${rateInfo.rate} / {displayUnit}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-slate-400" />
                    Est. Turnaround
                  </span>
                  <span className="font-semibold text-slate-800">
                    {wordCount > 0 ? estimatedTime : "—"}
                  </span>
                </div>
              </div>

              {/* CTA */}
              <button
                onClick={onRequestQuote}
                disabled={wordCount === 0}
                className="w-full mt-6 px-6 py-3.5 bg-orange-600 hover:bg-orange-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-sm rounded-full flex items-center justify-center gap-2 transition shadow-lg shadow-orange-600/20"
              >
                Get a Detailed Quote
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-[11px] text-slate-400 text-center mt-3">
                Estimate is indicative. Final pricing confirmed after document review.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceEstimator;
