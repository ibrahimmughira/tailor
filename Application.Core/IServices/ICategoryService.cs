using Application.Core.Common.Models;
using Application.Core.DTOs.Categories;

namespace Application.Core.IServices
{
    public interface ICategoryService
    {
        Task<PagedResponse<CategoryDto>> GetPagedAsync(int pageNumber, int pageSize, string? search = null);
        Task<CategoryDto?> GetByIdAsync(int id);
        Task<Result<Category>> CreateAsync(CreateCategoryDto dto);
        Task<Result<CategoryDto>> UpdateAsync(int id, UpdateCategoryDto dto);
        Task DeleteAsync(int id);
        Task<bool> IsNameUniqueAsync(string name, int? excludeId = null);
    }

}
