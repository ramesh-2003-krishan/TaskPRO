using TaskPRO.Application.features.TaskAutomation.DTOs;

namespace TaskPRO.Application.common.interfaces
{
    public interface ITaskAutomationService
    {
        Task<bool> ConfigureAsync(
            int taskId,
            ConfigureTaskAutomationRequest request,
            CancellationToken ct = default);
        Task<bool> GenerateDraftAsync(int taskId, CancellationToken ct = default);
    }
}