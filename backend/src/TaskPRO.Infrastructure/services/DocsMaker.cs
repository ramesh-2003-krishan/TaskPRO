using DocumentFormat.OpenXml;
using DocumentFormat.OpenXml.Packaging;
using DocumentFormat.OpenXml.Wordprocessing;

namespace TaskPRO.Infrastructure.services
{
    public static class DocxMaker
    {
        public static byte[] Make(string title, string text)
        {
            using var ms = new MemoryStream();
            using (var doc = WordprocessingDocument.Create(ms, WordprocessingDocumentType.Document))
            {
                var main = doc.AddMainDocumentPart();
                main.Document = new Document(new Body());
                var body = main.Document.Body!;

                body.Append(new Paragraph(new Run(new RunProperties(new Bold(), new FontSize { Val = "36" }), new Text(title))));

                foreach (var line in text.Split('\n'))
                {
                    var isHeading = line.StartsWith("#");
                    var clean = line.TrimStart('#', ' ');
                    var props = isHeading ? new RunProperties(new Bold(), new FontSize { Val = "28" }) : new RunProperties();
                    body.Append(new Paragraph(new Run(props, new Text(clean) { Space = SpaceProcessingModeValues.Preserve })));
                }
            }
            return ms.ToArray();
        }
    }
}