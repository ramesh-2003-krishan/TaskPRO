using System.Net.Http.Json;
using System.Text;
using System.Text.Json;
using DocumentFormat.OpenXml.Packaging;
using Microsoft.Extensions.Configuration;
using TaskPRO.Application.common.interfaces;

namespace TaskPRO.Infrastructure.services
{
    public class ClaudeService : ICloudeService
    {
        private readonly HttpClient _http;
        private readonly string _model;

        private const string SystemPrompt =
            "You help a university student write a FIRST DRAFT of an assignment. " +
            "Follow the lecturer's instructions and marking rules exactly. " +
            "Never invent references or facts; if you are unsure, say so in a short note at the end. " +
            "Use headings with '#'. Start with the line 'DRAFT - review before submitting'.";

        public ClaudeService(HttpClient http, IConfiguration config)
        {
            _http = http;
            _model = config["Claude:Model"] ?? "claude-sonnet-5-5";
            _http.BaseAddress = new Uri("https://api.anthropic.com/");
            _http.Timeout = TimeSpan.FromMinutes(5);
            _http.DefaultRequestHeaders.Add("x-api-key", config["Claude:ApiKey"]);
            _http.DefaultRequestHeaders.Add("anthropic-version", "2026-10-21");
        }

        public async Task<string> WriteDraftFileAsync(string prompt, IEnumerable<CloudeFile> files, CancellationToken ct = default)
        {
            var content = new List<object>();

            foreach (var f in files)
            {
                if (f.ContentType == "application/pdf")
                    content.Add(new { type = "document", source = new { type = "base64", media_type = "application/pdf", data = Convert.ToBase64String(f.Bytes) } });
                else if (f.ContentType.StartsWith("image/"))
                    content.Add(new { type = "image", source = new { type = "base64", media_type = f.ContentType, data = Convert.ToBase64String(f.Bytes) } });
                else
                    content.Add(new { type = "text", text = $"File: {f.name}\n{ReadAsText(f)}" });
            }
            content.Add(new { type = "text", text = prompt });

            var body = new { model = _model, max_tokens = 8000, system = SystemPrompt, messages = new[] { new { role = "user", content } } };

            var res = await _http.PostAsJsonAsync("v1/messages", body, ct);
            var json = await res.Content.ReadAsStringAsync(ct);
            if (!res.IsSuccessStatusCode) throw new Exception($"Claude API error {(int)res.StatusCode}: {json}");

            using var doc = JsonDocument.Parse(json);
            var sb = new StringBuilder();
            foreach (var block in doc.RootElement.GetProperty("content").EnumerateArray())
                if (block.GetProperty("type").GetString() == "text") sb.Append(block.GetProperty("text").GetString());
            return sb.ToString();
        }

        
        private static string ReadAsText(CloudeFile f)
        {
            if (f.ContentType.Contains("wordprocessingml"))
            {
                using var ms = new MemoryStream(f.Bytes);
                using var doc = WordprocessingDocument.Open(ms, false);
                return doc.MainDocumentPart?.Document.Body?.InnerText ?? "";
            }
            return Encoding.UTF8.GetString(f.Bytes);
        }
    }
}
