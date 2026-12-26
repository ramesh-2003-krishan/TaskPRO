using DocumentFormat.OpenXml.Packaging;
using Microsoft.Extensions.Configuration;
using System.Net.Http.Json;
using TaskPRO.Application.common.interfaces;
using System.Text;
using System.Text.Json;

namespace TaskPRO.Infrastructure.services
{
    public class OpenAiService : IAiService
    {
        public string Name => "OpenAI Service";
        private readonly HttpClient _http;
        private readonly string _model;

        public string SystemPrompt => AiPrompt.System;

        public OpenAiService(HttpClient http, IConfiguration config)
        {
            _http = http;
            _model = config["OpenAI:Model"] ?? "gpt-4o-mini";
            _http.BaseAddress = new Uri("https://api.openai.com/");
            _http.Timeout = TimeSpan.FromMinutes(5);
            _http.DefaultRequestHeaders.Add("Authorization", $"Bearer {config["OpenAI:ApiKey"]}");
        }

        public async Task<string> WriteDraftFileAsync(string prompt, IEnumerable<AiFile> files, CancellationToken ct = default)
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

            var body = new { model = _model, max_tokens = 8000, system_prompt = SystemPrompt, messages = new[] { new { role = "user", content } } };

            var res = await _http.PostAsJsonAsync("v1/messages", body, ct);
            var json = await res.Content.ReadAsStringAsync(ct);
            if (!res.IsSuccessStatusCode) throw new Exception($"OpenAI API error {(int)res.StatusCode}: {json}");

            using var doc = JsonDocument.Parse(json);
            var sb = new StringBuilder();
            foreach (var block in doc.RootElement.GetProperty("content").EnumerateArray())
                if (block.GetProperty("type").GetString() == "text") sb.Append(block.GetProperty("text").GetString());
            return sb.ToString();
}

        public async Task<string> GetAiProviders(CancellationToken ct = default)
        {
            var providers = new List<string> { "OpenAI", "Claude" };
            return await Task.FromResult(string.Join(", ", providers));
        }

        private static string ReadAsText(AiFile f)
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