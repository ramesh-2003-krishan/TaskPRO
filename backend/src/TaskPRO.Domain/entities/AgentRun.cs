namespace TaskPRO.Domain.entities
{
    public class AgentRun
    {
        public int Id { get; set; }
        public Guid UserId { get; set; }
        public string Provider { get; set; } = "";      
        public string Kind { get; set; } = "Automation"; 
        public int? TaskItemId { get; set; }
        public string Title { get; set; } = "";          
        public int InputTokens { get; set; }              
        public int OutputTokens { get; set; }             
        public string Status { get; set; } = "Success";   
        public string? ErrorMessage { get; set; }
        public int? DraftAttachmentId { get; set; }       
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    }
}