using System.ComponentModel.DataAnnotations;

namespace TaskPRO.Application.features.TaskAutomation.DTOs
{
    public class ConfigureTaskAutomationRequest
    {
        public bool Enabled { get; set; }

        [Required]
        public string Instructions { get; set; } = string.Empty;

        [Range(1, 1440)]
        public int WaitMinutes { get; set; } = 60;
    }
}
