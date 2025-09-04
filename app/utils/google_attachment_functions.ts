import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";

const handleAttachment = async (response: any, attachment: any) => {
  try {
    if (response.status !== 200) {
      console.warn(`Failed to fetch attachment ${attachment.filename}`);
      return null;
    }

    const base64Data = response.data?.data;
    if (!base64Data) {
      console.warn(`No data found for ${attachment.fileName}`);
      return null;
    }

    const fixedBase64 = base64Data.replace(/-/g, "+").replace(/_/g, "/");
    const fileBuffer = Buffer.from(fixedBase64, "base64");

    console.log(
      `Attachment ${attachment.fileName} (${attachment.mimeType}) fetched, size: ${fileBuffer.length} bytes`
    );

    let content: string | Buffer | Blob;

    switch (attachment.mimeType) {
      case "text/plain":
      case "text/html": {
        const text = fileBuffer.toString("utf-8");
        content = text;
        console.log("Text/HTML content preview:", text.slice(0, 200));
        break;
      }

      case "application/pdf": {
        const pdfBlob = new Blob([fileBuffer], { type: "application/pdf" });
        const pdfLoader = new PDFLoader(pdfBlob);
        const docs = await pdfLoader.load();
        content = docs.map((doc) => doc.pageContent).join("\n");
        break;
      }

      default: {
        content = fileBuffer;
        console.log(
          `Unhandled mimeType ${attachment.mimeType}, keeping raw buffer.`
        );
      }
    }

    return {
      content,
      mimeType: attachment.mimeType,
      filename: attachment.filename,
    };
  } catch (error) {
    console.error("Error handling attachment:", error);
    return null;
  }
};

export { handleAttachment };
