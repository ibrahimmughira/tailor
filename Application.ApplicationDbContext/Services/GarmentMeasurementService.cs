using Application.Core;
using Application.Core.Common.Interfaces;
using Application.Core.DTOs;
using Application.Domain.Entities.Garment;
using System.Text.Json;

namespace Application.Infrastructure.Services
{
    public class GarmentMeasurementService : IGarmentMeasurementService
    {
        private readonly IApplicationDbContext _context;

        public GarmentMeasurementService(IApplicationDbContext context) => _context = context;

        public async Task<Result<GarmentMeasurementDto>> GetByCategoryIdAsync(int categoryId)
        {
            var entity = await _context.Set<GarmentMeasurements>()
                .FirstOrDefaultAsync(gm => gm.CategoryId == categoryId);

            if (entity == null)
                return Result<GarmentMeasurementDto>.Failure("Not found", 404);

            var measurements = JsonSerializer.Deserialize<List<string>>(entity.Measurements) ?? new();

            return Result<GarmentMeasurementDto>.Success(new GarmentMeasurementDto
            {
                Id = entity.Id,
                CategoryId = entity.CategoryId,
                CategoryName = (await _context.Set<Category>().FindAsync(categoryId))?.Name ?? "",
                Measurements = measurements,
            });
        }

        public async Task<Result<GarmentMeasurementDto>> CreateOrUpdateAsync(CreateGarmentMeasurementDto dto)
        {
            // 1. تحميل الفئة من قاعدة البيانات (وليس فقط التحقق من وجودها)
            var category = await _context.Set<Category>().FindAsync(dto.CategoryId);
            if (category == null)
                return Result<GarmentMeasurementDto>.Failure("Category not found", 404);

            // 2. البحث عن الكيان الموجود
            var entity = await _context.Set<GarmentMeasurements>()
                .FirstOrDefaultAsync(gm => gm.CategoryId == dto.CategoryId);

            if (entity == null)
            {
                // 3. إنشاء كيان جديد مع إرفاق الفئة المحملة
                entity = new GarmentMeasurements
                {
                    CategoryId = dto.CategoryId,
                    Category = category       // ← هذا السطر يمنع EF من إنشاء Category جديدة
                };
                await _context.Set<GarmentMeasurements>().AddAsync(entity);
            }
            else
            {
                // 4. إذا كان الكيان موجوداً، فتأكد من أن خاصية Category مربوطة أيضاً
                entity.Category = category;
            }

            entity.Measurements = JsonSerializer.Serialize(dto.Measurements);
            await _context.SaveChangesAsync();

            return await GetByCategoryIdAsync(dto.CategoryId);
        }
    }

}
