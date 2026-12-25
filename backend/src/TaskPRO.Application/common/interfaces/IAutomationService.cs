using TaskPRO.Application.features.TaskAutomation.DTOs;

namespace TaskPRO.Application.common.interfaces
{
    public interface ITaskAutomationService
    {
        Task<bool> ConfigureAsync(
            int taskId,
            Guid createdById,
            ConfigureTaskAutomationRequest request,
            CancellationToken ct = default);
        Task<bool> GenerateDraftAsync(int taskId, Guid createdById, CancellationToken ct = default);

        Task<bool> GetAutomationAsync(int taskId, Guid createdById, CancellationToken ct = default);
        Task<string> GetAiProviders(CancellationToken ct = default);
    }
}