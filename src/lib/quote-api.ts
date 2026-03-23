export interface QuoteClient {
  name: string;
  phone: string;
  email: string;
}

export interface QuoteItemPayload {
  id: string;
  name: string;
  quantity: number;
  unit_price: number;
}

export interface QuotePayload {
  client: QuoteClient;
  items: QuoteItemPayload[];
  rental_date?: string;
  notes?: string;
}

export interface QuotePdfResult {
  blob: Blob;
  driveSaved: boolean;
  driveFileId?: string;
  driveFileLink?: string;
  driveError?: string;
}

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export async function generateQuotePdf(payload: QuotePayload): Promise<QuotePdfResult> {
  const response = await fetch(`${API_BASE_URL}/api/orcamentos/pdf`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let errorMessage = "Falha ao gerar o PDF do orcamento.";
    try {
      const json = await response.json();
      if (typeof json?.detail === "string") {
        errorMessage = json.detail;
      }
    } catch {
      // No-op: fallback to default message.
    }
    throw new Error(errorMessage);
  }

  const blob = await response.blob();

  return {
    blob,
    driveSaved: response.headers.get("X-Drive-Status") === "saved",
    driveFileId: response.headers.get("X-Drive-File-Id") || undefined,
    driveFileLink: response.headers.get("X-Drive-File-Link") || undefined,
    driveError: response.headers.get("X-Drive-Error") || undefined,
  };
}

export function downloadPdfBlob(blob: Blob, filename: string): void {
  const url = window.URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.URL.revokeObjectURL(url);
}
