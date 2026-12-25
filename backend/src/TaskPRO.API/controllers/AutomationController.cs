using Microsoft.AspNetCore.Mvc;
using TaskPRO.Application.common.interfaces;
using Microsoft.AspNetCore.Authorization;
using TaskPRO.Application.features.TaskAutomation.DTOs;
using TaskPRO.Application.interfaces;

namespace TaskPRO.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class AutomationController : ControllerBase
    {
        private readonly ITaskAutomationService _taskAutomationService;
        private readonly ITaskAccessService _taskAccessService;
        private readonly ICurrentUserService _currentUserService;

        private readonly IAiService _aiService;

        public AutomationController(
            ITaskAutomationService taskAutomationService,
            ITaskAccessService taskAccessService,
            ICurrentUserService currentUserService,
            IAiService aiService)
        {
            _taskAutomationService = taskAutomationService;
            _taskAccessService = taskAccessService;
            _currentUserService = currentUserService;
            _aiService = aiService;
        }

        [HttpPost("tasks/{taskId:int}/automation")]
        public async Task<IActionResult> ConfigureAsync(
            int taskId,
            [FromBody] ConfigureTaskAutomationRequest request,
            CancellationToken ct)
        {
            if (taskId <= 0)
            {
                return BadRequest(new { Message = "Invalid task ID." });
            }

            var userId = _currentUserService.UserId;
            if (userId == null)
            {
                return Unauthorized();
            }

            if (!await _taskAccessService.HasAccessToTaskAsync(taskId, userId.Value, ct))
            {
                return NotFound(new { Message = "Task not found." });
            }

            var configured = await _taskAutomationService.ConfigureAsync(taskId, userId.Value, request, ct);
            if (!configured)
            {
                return NotFound(new { Message = "Task not found." });
            }

            return Ok(new { Message = "Task automation configured successfully." });
        }

        [HttpPost("tasks/{taskId:int}/generate-draft/")]
        public async Task<IActionResult> GenerateDraftAsync(int taskId, CancellationToken ct)
        {
            

            if (taskId <= 0)
            {
                return BadRequest(new { Message = "Invalid task ID." });
            }

            var userId = _currentUserService.UserId;
            if (userId == null)
            {
                return Unauthorized();
            }

            if (!await _taskAccessService.HasAccessToTaskAsync(taskId, userId.Value, ct))
            {
                return NotFound(new { Message = "Task not found." });
            }

            try
            {
                var generated = await _taskAutomationService.GenerateDraftAsync(taskId, userId.Value, ct);
                if (!generated)
                {
                    return StatusCode(
                        StatusCodes.Status502BadGateway,
                        new { Message = "Draft generation failed. Check the automation status and error message." });
                }
            }
            catch (KeyNotFoundException)
            {
                return NotFound(new { Message = "Configure automation for this task first." });
            }

            return Ok(new { Message = "Draft generated successfully." });
        }

        [HttpGet("tasks/{taskId:int}/automation")]
        public async Task<IActionResult> GetAutomationAsync(int taskId, CancellationToken ct)
        {
            if (taskId <= 0)
            {
                return BadRequest(new { Message = "Invalid task ID." });
            }

            var userId = _currentUserService.UserId;
            if (userId == null)
            {
                return Unauthorized();
            }

            if (!await _taskAccessService.HasAccessToTaskAsync(taskId, userId.Value, ct))
            {
                return NotFound(new { Message = "Task not found." });
            }

            var status = await _taskAutomationService.GetAutomationAsync(taskId, userId.Value, ct);
            if (status == null)
            {
                return NotFound(new { Message = "No automation configured for this task." });
            }

            return Ok(status);
        }

        [HttpGet("/api/ai/providers")]
        [Authorize]
        public IActionResult GetAiProviders()
        {
            var providers = _taskAutomationService.GetAiProviders();
            return Ok(providers);
        }
    }
}