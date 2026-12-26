using System.Text;
using DocumentFormat.OpenXml.Packaging;
using TaskPRO.Application.common.interfaces;
using UglyToad.PdfPig;
using PDFtoImage;

namespace TaskPRO.Infrastructure.services
{
    public static class FileText
    {
        public static string ReadAsText(AiFile file)
        {
            if (file.ContentType == "application/pdf")
            {
                using var pdf = PdfDocument.Open(file.Bytes);
                using var stream = new MemoryStream(file.Bytes);
                using var renderedPages = Conversion.ToImages(stream).GetEnumerator();
                var sb = new StringBuilder();
                int pageNumber = 1;
                
                foreach (var page in pdf.GetPages())
                {
                    var text = page.Text;
                    var hasRenderedPage = renderedPages.MoveNext();
                    sb.AppendLine($"Page {pageNumber}:");

                    if (!string.IsNullOrWhiteSpace(text))
                    {
                        sb.AppendLine(text);
                        if (hasRenderedPage)
                        {
                            renderedPages.Current.Dispose();
                        }
                    }
                    else if (hasRenderedPage)
                    {
                        using var bitmap = renderedPages.Current;
                        sb.AppendLine(
                            $"[Scanned page rendered ({bitmap.Width}x{bitmap.Height}); OCR is required to extract its text.]");
                    }
                    else
                    {
                        sb.AppendLine("[Scanned page detected, but rendering failed.]");
                    }

                    pageNumber++;
                }
                return sb.ToString();
            }
            else if (file.ContentType.StartsWith("text/"))
            {
                return Encoding.UTF8.GetString(file.Bytes);
            }
            else if (file.ContentType == "application/vnd.openxmlformats-officedocument.wordprocessingml.document")
            {
                using var ms = new MemoryStream(file.Bytes);
                using var doc = WordprocessingDocument.Open(ms, false);
                var sb = new StringBuilder();
                foreach (var text in doc.MainDocumentPart.Document.Descendants<DocumentFormat.OpenXml.Wordprocessing.Text>())
                {
                    sb.Append(text.Text);
                }
                return sb.ToString();
            }
            else 
            {
                return $"File: {file.name}\n[Binary content not displayed]";
            }
        }
    }
}