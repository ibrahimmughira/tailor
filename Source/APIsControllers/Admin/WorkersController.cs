using Application.Core;
using Application.Core.DTOs.Worker;
using Application.Domain.Common.Enums;
using Microsoft.Extensions.Caching.Memory;

namespace Application.App.APIsControllers.Admin
{

    public class WorkersController(IWorkersService workersService) : APIControllerBase
    {
        private readonly IWorkersService _workersService = workersService;

        [HttpGet]
        public async Task<ActionResult> GetWorkers([FromQuery] WorkerType? type) =>
            HandleResult(await _workersService.GetWorkersAsync(type));

        [HttpGet("{userId}")]
        public async Task<ActionResult> GetWorker(string userId) =>
            HandleResult(await _workersService.GetWorkerByIdAsync(userId));

        [HttpPost]
        public async Task<ActionResult> CreateWorker([FromBody] CreateWorkerDto dto) =>
            HandleResult(await _workersService.CreateWorkerAsync(dto));

        [HttpPut("{userId}")]
        public async Task<ActionResult> UpdateWorker(string userId, [FromBody] UpdateWorkerDto dto) =>
            HandleResult(await _workersService.UpdateWorkerAsync(userId, dto));

        [HttpDelete("{userId}")]
        public async Task<ActionResult> DeleteWorker(string userId) =>
            HandleResult(await _workersService.DeleteWorkerAsync(userId));


        [HttpPost("reset-password")]
        public async Task<ActionResult> ResetWorkerPassword([FromBody] WorkerResetPasswordDto dto)
            => HandleResult(await _workersService.ResetWorkerPasswordAsync(dto));

        // الخطوة 1: التحقق من البريد
        [HttpPost("check-email")]
        public async Task<ActionResult> CheckEmail([FromBody] CheckEmailDto Dto)
            => HandleResult(await _workersService.CheckEmailAsync(Dto));

        // الخطوة 2: تفعيل الحساب برمز PIN وكلمة مرور جديدة
        [HttpPost("activate")]
        public async Task<ActionResult> Activate([FromBody] ActivateDto dto)
             => HandleResult(await _workersService.ActivateWorkerAsync(dto));

    }
}
