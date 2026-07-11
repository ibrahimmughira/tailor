using Application.Core;
using Application.Core.Common.Interfaces;
using Application.Core.Common.Models;
using Application.Core.DTOs.Categories;
using Application.Domain.Common.Enums;

namespace Application.Infrastructure.Services
{
    public class CategoryService : ICategoryService
    {
        private readonly IApplicationDbContext _context;

        public CategoryService(IApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<PagedResponse<CategoryDto>> GetPagedAsync(int pageNumber, int pageSize, string? search = null)
        {
            var query = _context.Set<Category>().AsQueryable();

            if (!string.IsNullOrWhiteSpace(search))
            {
                query = query.Where(c => c.Name.Contains(search));
            }

            var totalRecords = await query.CountAsync();

            var categories = await query
                .OrderByDescending(c => c.CreatedAt)
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .Select(c => new CategoryDto
                {
                    Id = c.Id,
                    Name = c.Name,
                    CreatedAt = c.CreatedAt,
                    Type = ((CategoryType)c.Type).ToString(),
                    ComponentCount = c.Components.Count,
                    AttributeCount = c.Attributes.Count
                })
                .ToListAsync();

            return new PagedResponse<CategoryDto>
            {
                PageNumber = pageNumber,
                PageSize = pageSize,
                TotalRecords = totalRecords,
                Data = categories
            };
        }

        public async Task<CategoryDto?> GetByIdAsync(int id)
        {
            return await _context.Set<Category>()
                .Where(c => c.Id == id)
                .Select(c => new CategoryDto
                {
                    Id = c.Id,
                    Name = c.Name,
                    CreatedAt = c.CreatedAt,
                    ComponentCount = c.Components.Count,
                    AttributeCount = c.Attributes.Count
                })
                .FirstOrDefaultAsync();
        }

        public async Task<Result<Category>> CreateAsync(CreateCategoryDto dto)
        {
            // التحقق من التفرد
            if (!await IsNameUniqueAsync(dto.Name))
                throw new InvalidOperationException("Category name already exists.");

            var entity = new Category
            {
                Name = dto.Name.Trim(),
                Type = dto.Type,
                CreatedAt = DateTime.UtcNow
            };

            await _context.Set<Category>().AddAsync(entity);
            await _context.SaveChangesAsync();
            return Result<Category>.Success(entity);

        }

        public async Task<Result<CategoryDto>> UpdateAsync(int id, UpdateCategoryDto dto)
        {
            var entity = await _context.Set<Category>().FindAsync(id);
            if (entity == null)
                return Result<CategoryDto>.Failure("Category not found.", 404);

            if (!await IsNameUniqueAsync(dto.Name, id))
                return Result<CategoryDto>.Failure("Category name already exists.", 400);

            entity.Name = dto.Name.Trim();
            await _context.SaveChangesAsync();

            return Result<CategoryDto>.Success(new CategoryDto
            {
                Id = entity.Id,
                Name = entity.Name,
                CreatedAt = entity.CreatedAt,
                ComponentCount = entity.Components.Count,
                AttributeCount = entity.Attributes.Count
            });

        }

        public async Task DeleteAsync(int id)
        {
            var entity = await _context.Set<Category>().FindAsync(id)
                         ?? throw new KeyNotFoundException($"Category with id {id} not found.");

            _context.Set<Category>().Remove(entity);
            await _context.SaveChangesAsync();
        }

        public async Task<bool> IsNameUniqueAsync(string name, int? excludeId = null)
        {
            var query = _context.Set<Category>().Where(c => c.Name == name.Trim());
            if (excludeId.HasValue)
                query = query.Where(c => c.Id != excludeId.Value);
            return !await query.AnyAsync();
        }

    }
}
