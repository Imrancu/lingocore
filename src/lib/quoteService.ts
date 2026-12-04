export interface QuoteRequestPayload {
  fullName: string;
  company: string;
  email: string;
  phone?: string;
  serviceRequired: string;
  sourceLanguage: string;
  targetLanguage: string;
  projectType: string;
  estimatedVolume: string;
  projectDeadline: string;
  projectDescription: string;
  file?: File | null;
}

const DEFAULT_QUOTE_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbytsj1Yi4VSpFVh1veXwkXOPmbVocOxW5cDeRkki3rnW8SHB235x0g5NwCNNkgT-WL9/exec";

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

const readFileAsBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Failed to read uploaded file."));
      }
    };
    reader.onerror = () => reject(new Error("Failed to read uploaded file."));
    reader.readAsDataURL(file);
  });

export const submitQuoteRequest = async (payload: QuoteRequestPayload): Promise<void> => {
  const webhookUrl =
    import.meta.env.VITE_QUOTE_WEBHOOK_URL?.trim() || DEFAULT_QUOTE_WEBHOOK_URL;

  let fileBase64: string | undefined;
  let fileName: string | undefined;
  let fileMimeType: string | undefined;

  if (payload.file) {
    if (payload.file.size > MAX_FILE_SIZE_BYTES) {
      throw new Error("Uploaded file must be 10 MB or smaller.");
    }
    fileBase64 = await readFileAsBase64(payload.file);
    fileName = payload.file.name;
    fileMimeType = payload.file.type || "application/octet-stream";
  }

  const body = JSON.stringify({
    submittedAt: new Date().toISOString(),
    fullName: payload.fullName.trim(),
    company: payload.company.trim(),
    email: payload.email.trim(),
    phone: payload.phone?.trim() || "",
    serviceRequired: payload.serviceRequired,
    sourceLanguage: payload.sourceLanguage,
    targetLanguage: payload.targetLanguage,
    projectType: payload.projectType,
    estimatedVolume: payload.estimatedVolume,
    projectDeadline: payload.projectDeadline,
    projectDescription: payload.projectDescription.trim(),
    fileName,
    fileMimeType,
    fileBase64,
    sourceUrl: typeof window !== "undefined" ? window.location.href : "",
  });

  // Use text/plain so the browser skips the CORS preflight OPTIONS request,
  // which Google Apps Script Web Apps do not handle.
  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body,
  });

  if (!response.ok) {
    throw new Error(`Submission failed with status ${response.status}.`);
  }

  const text = await response.text();
  if (text) {
    try {
      const parsed = JSON.parse(text) as { ok?: boolean; error?: string };
      if (parsed.ok === false) {
        throw new Error(parsed.error || "Failed to save quote request.");
      }
    } catch (err) {
      if (err instanceof SyntaxError) {
        // Non-JSON 200 response from Apps Script is treated as success
        return;
      }
      throw err;
    }
  }
};
