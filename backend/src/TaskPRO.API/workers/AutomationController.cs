using Microsoft.EntityFrameworkCore;
using TaskPRO.Application.common.interfaces;
using TaskPRO.Domain.entities;
using TaskPRO.Domain.enums;
using TaskPRO.Infrastructure.Data;
using TaskPRO.Infrastructure.services;

namespace TaskPRO.API.Workers
{
    public class AutomationWorker : BackgroundService
    {
        private readonly IServiceScopeFactory _scopes;
        private readonly ILogger<AutomationWorker> _log;

        public AutomationWorker(IServiceScopeFactory scopes, ILogger<AutomationWorker> log)
        {
            _scopes = scopes; _log = log;
        }

        protected override async Task ExecuteAsync(CancellationToken stop)
        {
            while (!stop.IsCancellationRequested)
            {
                try { await CheckAsync(stop); }
                catch (Exception ex) { _log.LogError(ex, "Automation check failed"); }

                await Task.Delay(TimeSpan.FromMinutes(1), stop);   
            }
        }

        private async Task CheckAsync(CancellationToken ct)
        {
            using var scope = _scopes.CreateScope();
            var db = scope.ServiceProvider.GetRequiredService<AppDBContext>();
            var automation = scope.ServiceProvider.GetRequiredService<ITaskAutomationService>();

            var today = DateOnly.FromDateTime(DateTime.Now);
            var tomorrow = today.AddDays(1);
            var open = new[] { TaskPRO.Domain.enums.TaskStatus.Completed, TaskPRO.Domain.enums.TaskStatus.Cancelled };

            
            var needReminder = await db.TaskAutomations.Include(a => a.TaskItem)
                .Where(a => a.Enabled && a.Status == "Waiting" && a.ReminderNotificationId == null
                         && a.TaskItem!.DueDate >= today && a.TaskItem.DueDate <= tomorrow
                         && !open.Contains(a.TaskItem.Status))
                .ToListAsync(ct);

            foreach (var a in needReminder)
            {
                var t = a.TaskItem!;
                var n = new Notification
                {
                    UserId = t.AssignedToUserId ?? t.CreatedByUserId,
                    Title = "Deadline soon",
                    Message = $"\"{t.Title}\" is due {t.DueDate:yyyy-MM-dd}. Open this notification, or Claude will start a draft in {a.WaitMinutes} minutes.",
                    Type = NotificationType.System,
                    ProjectId = t.ProjectId,
                    TaskItemId = t.Id
                };
                db.Notifications.Add(n);
                await db.SaveChangesAsync(ct);          // now n.Id exists
                a.ReminderNotificationId = n.Id;
                a.ReminderSentAt = DateTime.UtcNow;
                await db.SaveChangesAsync(ct);
            }

          
            var due = await db.TaskAutomations.Include(a => a.TaskItem)
                .Where(a => a.Enabled && a.Status == "Waiting" && a.ReminderNotificationId != null
                         && a.ReminderSentAt <= DateTime.UtcNow.AddMinutes(-a.WaitMinutes)
                         && !open.Contains(a.TaskItem!.Status))
                .ToListAsync(ct);

            foreach (var a in due)
            {
                var read = await db.Notifications.AnyAsync(n => n.Id == a.ReminderNotificationId && n.IsRead, ct);
                if (read) continue;                    
                await automation.GenerateDraftAsync(a.TaskItemId, a.TaskItem!.AssignedToUserId ?? a.TaskItem.CreatedByUserId);
            }
        }
    }
}