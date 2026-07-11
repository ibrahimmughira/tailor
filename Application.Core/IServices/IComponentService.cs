using Application.Core.DTOs.Components;
using Microsoft.AspNetCore.Http;

namespace Application.Core.IServices
{
    public interface IComponentService
    {
        Task<Result<List<ComponentDto>>> GetAllAsync();
        Task<Result<ComponentDto>> GetByIdAsync(int id);
        Task<Result<ComponentDto>> CreateAsync(CreateComponentDto dto, IFormFile? file);
        Task<Result<ComponentDto>> UpdateAsync(int id, UpdateComponentDto dto, IFormFile? file);
        Task<Result> DeleteAsync(int id);
    }
}
