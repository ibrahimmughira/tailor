using Application.Core.DTOs.Worker;
using Microsoft.Extensions.Caching.Memory;

namespace Application.Core.IServices
{
    public interface IWorkersService
    {
        Task<Result<List<WorkerDto>>> GetWorkersAsync(WorkerType? type = null);
        Task<Result<WorkerDto>> GetWorkerByIdAsync(string userId);
        Task<Result<WorkerDto>> CreateWorkerAsync(CreateWorkerDto dto);
        Task<Result> UpdateWorkerAsync(string userId, UpdateWorkerDto dto);
        Task<Result> DeleteWorkerAsync(string userId);
        Task<Result> CheckEmailAsync(CheckEmailDto Dto);
        Task<Result> ActivateWorkerAsync(ActivateDto dto);
        Task<Result<ActivateDto>> ResetWorkerPasswordAsync(WorkerResetPasswordDto dto);

    }
}
