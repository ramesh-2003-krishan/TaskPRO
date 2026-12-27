using Microsoft.Extensions.Configuration;
using TaskPRO.Application.common.interfaces;
using System.Text;
using System.Text.Json;
using System.Net.Http.Json;

namespace TaskPRO.Infrastructure.services
{
    public class DeepSeekService : IAiService
    {
        public string Name => "DeepSeek Service";
        private readonly HttpClient _http;
        private readonly string _model;

        public string SystemPrompt => AiPrompt.System;

        public DeepSeekService(HttpClient http, IConfiguration config)
        {
            _http = http;
            _model = config["DeepSeek:Model"] ?? "deepseek-1";
            _http.BaseAddress = new Uri("https://api.deepseek.ai/");
            _http.Timeout = TimeSpan.FromMinutes(5);
            _http.DefaultRequestHeaders.Add("Authorization", $"Bearer {config["DeepSeek:ApiKey"]}");
        }

        public async Task<string> WriteDraftFileAsync(string prompt, IEnumerable<AiFile> files, CancellationToken ct = default)
        {
            var content = new List<object>();

            foreach (var f in files)
            {
                var extractedText = FileText.ReadAsText(f);
                content.Add(new { type = "text", text = $"File: {f.name}\n{extractedText}" });
            }
            content.Add(new { type = "text", text = prompt });

            var body = new { model = _model, max_tokens = 8000, system_prompt = SystemPrompt, messages = new[] { new { role = "user", content } } };

            var res = await _http.PostAsJsonAsync("v1/messages", body, ct);
            var json = await res.Content.ReadAsStringAsync(ct);
            if (!res.IsSuccessStatusCode) throw new Exception($"DeepSeek API error {(int)res.StatusCode}: {json}");

            using var doc = JsonDocument.Parse(json);
            var sb = new StringBuilder();
            foreach (var block in doc.RootElement.GetProperty("content").EnumerateArray())
                if (block.GetProperty("type").GetString() == "text") sb.Append(block.GetProperty("text").GetString());
            return sb.ToString();
        }

        public async Task<string> GetAiProviders(CancellationToken ct = default)
        {
            var providers = new List<string> { "OpenAI", "Claude", "Grok AI", "Kimi AI", "DeepSeek" };
            return await Task.FromResult(string.Join(", ", providers));
        }
    }
}