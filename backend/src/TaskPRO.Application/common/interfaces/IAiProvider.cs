namespace TaskPRO.Application.common.interfaces
{
    public record AiFile(string name,string ContentType, byte[] Bytes);

    public interface IAiService
    {
        string Name { get; }
        Task<string> WriteDraftFileAsync(string prompt,IEnumerable<AiFile> files, CancellationToken ct = default);
        Task<string> GetAiProviders(CancellationToken ct = default);
    }
}