namespace TaskPRO.Application.common.interfaces
{
    public interface ITaskAutomationService
    {
        Task GenerateDraftAsync(int taskId, CancellationToken ct = default);
    }
}