using DocumentFormat.OpenXml.Office2010.Excel;
using Microsoft.EntityFrameworkCore;
using TaskPRO.Application.common.interfaces;
using TaskPRO.Application.features.TaskAutomation.DTOs;
using TaskPRO.Domain.entities;
using TaskPRO.Domain.enums;
using TaskPRO.Infrastructure.Data;

namespace TaskPRO.Infrastructure.services
{
    public class AutomationService : ITaskAutomationService
    {
        private readonly AppDBContext _db;
        private readonly IAiService _claude;
        private readonly IFileStorageService _storage;

        public AutomationService(AppDBContext db, IAiService claude, IFileStorageService storage)
        {
            _db = db; _claude = claude; _storage = storage;
        }

        public async Task<bool> ConfigureAsync(
            int taskId,
            Guid createdById,
            ConfigureTaskAutomationRequest request,
            CancellationToken ct = default)
        {
            var taskExists = await _db.Tasks.AnyAsync(task => task.Id == taskId, ct);
            if (!taskExists)
            {
                return false;
            }

            var task = await _db.Tasks.FirstOrDefaultAsync(task => task.Id == taskId && task.CreatedByUserId == createdById, ct);
            if (task == null)
            {
                return false;
            }

            var automation = await _db.TaskAutomations
                .FirstOrDefaultAsync(item => item.TaskItemId == taskId, ct);

            if (automation == null)
            {
                automation = new TaskAutomation { TaskItemId = taskId };
                _db.TaskAutomations.Add(automation);
            }

            automation.Enabled = request.Enabled;
            automation.Instructions = request.Instructions.Trim();
            automation.WaitMinutes = request.WaitMinutes;
            automation.Status = "Waiting";
            automation.ErrorMessage = null;

            await _db.SaveChangesAsync(ct);
            return true;
        }

        public async Task<bool> GenerateDraftAsync(int taskId, Guid createdById, CancellationToken ct = default)
        {
            var auto = await _db.TaskAutomations
                .Include(a => a.TaskItem).ThenInclude(t => t!.Attachments)
                .FirstOrDefaultAsync(a => a.TaskItemId == taskId, ct)
                ?? throw new KeyNotFoundException("No automation for this task.");

            var task = auto.TaskItem!;
            var owner = task.AssignedToUserId ?? task.CreatedByUserId;

            auto.Status = "Running";
            auto.ErrorMessage = null;
            await _db.SaveChangesAsync(ct);

            try
            {
                
                var files = new List<AiFile>();
                foreach (var a in task.Attachments.Where(x => !x.FileName.StartsWith("Claude draft")))
                {
                    await using var stream = await _storage.OpenReadAsync(a.FilePath, ct);
                    using var ms = new MemoryStream();
                    await stream.CopyToAsync(ms, ct);
                    files.Add(new AiFile(a.FileName, a.ContentType, ms.ToArray()));
                }

               
                var prompt = $"""
                    Task title: {task.Title}
                    Task details: {task.Description}
                    Due date: {task.DueDate:yyyy-MM-dd}

                    Extra notes from the student:
                    {auto.Instructions}

                    Use the attached files from the lecturer. Write the complete assignment now.
                    """;

               
                var text = await _claude.WriteDraftFileAsync(prompt, files, ct);

               
                var fileName = $"Claude draft - {task.Title}.docx";
                var bytes = DocxMaker.Make(task.Title, text);
                using var docStream = new MemoryStream(bytes);
                var path = await _storage.SaveAsync(docStream, fileName, $"tasks/{taskId}", ct);

                var attachment = new TaskAttachment
                {
                    FileName = fileName,
                    FilePath = path,
                    ContentType = "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                    SizeBytes = bytes.Length,
                    TaskItemId = taskId,
                    UploadedByUserId = owner
                };
                _db.TaskAttachments.Add(attachment);
                await _db.SaveChangesAsync(ct);

               
                auto.DraftAttachmentId = attachment.Id;
                auto.Status = "Ready";
                _db.Notifications.Add(new Notification
                {
                    UserId = owner,
                    Title = "Draft ready",
                    Message = $"Claude finished a draft for \"{task.Title}\". Please check it before you submit.",
                    Type = NotificationType.System,
                    ProjectId = task.ProjectId,
                    TaskItemId = taskId
                });
                await _db.SaveChangesAsync(ct);
                return true;
            }
            catch (Exception ex)
            {
                auto.Status = "Failed";
                auto.ErrorMessage = ex.Message;
                _db.Notifications.Add(new Notification
                {
                    UserId = owner,
                    Title = "Draft failed",
                    Message = $"Claude could not finish the draft for \"{task.Title}\". Please do it yourself or try again.",
                    Type = NotificationType.System,
                    ProjectId = task.ProjectId,
                    TaskItemId = taskId
                });
                await _db.SaveChangesAsync(ct);
                return false;
            }
        }

        public async Task<string> GetAiProviders(CancellationToken ct = default)
        {
            return await GetAiProviders(ct);
        }

        public async Task<bool> GetAutomationAsync(int taskId, Guid createdById, CancellationToken ct = default)
        {
            var automation = await _db.TaskAutomations
                .FirstOrDefaultAsync(a => a.TaskItemId == taskId, ct);

            if (automation == null)
            {
                return false;
            }

            return true;
        }
    }
}