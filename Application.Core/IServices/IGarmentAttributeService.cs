using Application.Core.DTOs.Garment;
using Microsoft.AspNetCore.Http;

namespace Application.Core.IServices
{
    public interface IGarmentAttributeService
    {
        Task<Result<List<GarmentAttributeDto>>> GetByCategoryAsync(int categoryId);
        Task<Result<GarmentAttributeDto>> GetByIdAsync(int id);
        Task<Result<GarmentAttributeDto>> CreateAsync(CreateGarmentAttributeDto dto, List<IFormFile>? optionImages);
        Task<Result<GarmentAttributeDto>> UpdateAsync(int id, CreateGarmentAttributeDto dto, List<IFormFile>? optionImages);
        Task<Result> DeleteAsync(int id);
    }
}
