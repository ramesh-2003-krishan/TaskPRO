namespace TaskPRO.Application.common.interfaces
{
    public record CloudeFile(string name,string ContentType, byte[] Bytes);

    public interface ICloudeService
    {
        Task<string> WriteDraftFileAsync(string prompt,IEnumerable<CloudeFile> files, CancellationToken ct = default);
    }
}