namespace TaskPRO.Domain.entities
{
    public class TaskAutomation
    {
        public int Id { get; set; }
        public int TaskItemId { get; set; }
        public TaskItem? TaskItem { get; set; }

        public bool Enabled { get; set; }                 
        public string Instructions { get; set; } = "";    
        public int WaitMinutes { get; set; } = 60;       

        public DateTime? ReminderSentAt { get; set; }
        public int? ReminderNotificationId { get; set; } 
        public string Status { get; set; } = "Waiting";   
        public string? ErrorMessage { get; set; }
        public int? DraftAttachmentId { get; set; }
    }
}