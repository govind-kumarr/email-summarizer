import { Buffer } from "buffer";
import moment from "moment";

type GmailMessage = any;

function getHeader(headers: any[], name: string): string | undefined {
  const header = headers.find(
    (h) => h.name.toLowerCase() === name.toLowerCase()
  );
  return header ? header.value : undefined;
}

function getSenderInfo(headers: any[]) {
  const fromHeader = getHeader(headers, "From");
  if (!fromHeader) return { senderName: "", senderEmail: "" };

  const match = fromHeader.match(/^(.*)<(.+)>$/);

  if (match) {
    return {
      senderName: match[1].trim().replace(/"/g, ""),
      senderEmail: match[2].trim(),
    };
  }

  return { senderName: null, senderEmail: fromHeader.trim() };
}

function decodeBody(data: string): string {
  return Buffer.from(data, "base64").toString("utf-8");
}

function extractBody(parts: any[]): { plain?: string; html?: string } {
  let body: { plain?: string; html?: string } = {};

  for (const part of parts) {
    if (part.mimeType === "text/plain" && part.body?.data) {
      body.plain = decodeBody(part.body.data);
    }
    if (part.mimeType === "text/html" && part.body?.data) {
      body.html = decodeBody(part.body.data);
    }
    if (part.parts) {
      const childBody = extractBody(part.parts);
      body = { ...body, ...childBody };
    }
  }

  return body;
}

function extractAttachments(parts: any[]): {
  fileName: string;
  mimeType: string;
  size: number;
  attachmentId: string;
}[] {
  let attachments: {
    fileName: string;
    mimeType: string;
    size: number;
    attachmentId: string;
  }[] = [];

  for (const part of parts) {
    if (part.filename && part.body?.attachmentId) {
      attachments.push({
        fileName: part.filename,
        mimeType: part.mimeType || "",
        size: part.body.size || 0,
        attachmentId: part.body.attachmentId,
      });
    }

    if (part.parts) {
      attachments = attachments.concat(extractAttachments(part.parts));
    }
  }

  return attachments;
}

export function formatGmailTime(date: Date | string): string {
  const d = moment(date);
  const now = moment();

  if (d.isSame(now, "day")) {
    return d.format("h:mm A");
  }

  if (d.isSame(now, "year")) {
    return d.format("MMM D");
  }

  return d.format("MMM D, YYYY");
}

export function parseGmailMessage(message: GmailMessage, googleUserId: string) {
  const headers = message.payload.headers;

  const senderInfo = getSenderInfo(headers);
  const subject = getHeader(headers, "Subject");
  const date = getHeader(headers, "Date");

  const body = extractBody(message.payload.parts || []);
  const attachments = extractAttachments(message.payload.parts || []);

  const bodyObj = {
    plain: body.plain || null,
    html: body.html || null,
    fallback: {
      type: body.plain ? "plain" : body.html ? "html" : "snippet",
      content: body.plain || body.html || message.snippet,
    },
  };

  return {
    ...senderInfo,
    subject,
    body: bodyObj,
    recievedAt: date ? new Date(date) : null,
    messageId: message.id,
    googleUserId,
    attachments,
    snippet: message.snippet,
  };
}
