using Application.Core;
using Application.Core.Common.Interfaces;
using Application.Core.DTOs.Garment;
using Application.Domain.Common.Enums;
using Application.Domain.Entities.Garment;
using Microsoft.AspNetCore.Http;
namespace Application.Infrastructure.Services
{
    public class GarmentAttributeService : IGarmentAttributeService
    {
        private readonly IApplicationDbContext _context;
        private readonly IFileService _fileService;
        private readonly string _imageMainPath = "wwwroot";
        private readonly string _imageSubPath = "uploads/GarmentAttribute";
        public GarmentAttributeService(IApplicationDbContext context, IFileService fileService)
        {
            _context = context;
            _fileService = fileService;
        }
        public async Task<Result<List<GarmentAttributeDto>>> GetByCategoryAsync(int categoryId)
        {
            var list = await _context.Set<GarmentAttribute>()
                .Include(a => a.Options)
                .Where(a => a.CategoryId == categoryId)
                .Select(a => new GarmentAttributeDto
                {
                    Id = a.Id,
                    Name = a.Name,
                    CategoryId = a.CategoryId,
                    ImageUrl = a.ImageUrl,
                    Type = a.Category.Type,
                    Options = a.Options.Select(o => new GarmentAttributeOptionDto
                    {
                        Id = o.Id,
                        Value = o.Value,
                        ImageUrl = o.ImageUrl,
                        AdditionalQuantity = o.AdditionalQuantity
                    }).ToList()
                })
                .ToListAsync();

            return Result<List<GarmentAttributeDto>>.Success(list);
        }

        public async Task<Result<GarmentAttributeDto>> GetByIdAsync(int id)
        {
            var entity = await _context.Set<GarmentAttribute>()
                .Include(a => a.Options)
                .FirstOrDefaultAsync(a => a.Id == id);
            if (entity == null) return Result<GarmentAttributeDto>.Failure("Not found", 404);

            return Result<GarmentAttributeDto>.Success(new GarmentAttributeDto
            {
                Id = entity.Id,
                Name = entity.Name,
                CategoryId = entity.CategoryId,
                ImageUrl = entity.ImageUrl,
                Options = entity.Options.Select(o => new GarmentAttributeOptionDto
                {
                    Id = o.Id,
                    Value = o.Value,
                    ImageUrl = o.ImageUrl,
                    AdditionalQuantity = o.AdditionalQuantity
                }).ToList()
            });
        }

        public async Task<Result<GarmentAttributeDto>> CreateAsync(CreateGarmentAttributeDto dto, List<IFormFile>? optionImages)
        {
            // --- التحقق من الفئة ---
            var category = await _context.Set<Category>().FindAsync(dto.CategoryId);
            if (category == null)
                return Result<GarmentAttributeDto>.Failure("Category not found", 404);

            // --- تجهيز قائمة أسماء الملفات المرفوعة ---
            var uploadedFileNames = new List<string>();
            using var transaction = await _context.BeginTransactionAsync();

            try
            {
                // --- رفع الصور للخيارات ---
                var optionsWithImages = new List<(CreateGarmentAttributeOptionDto dto, string imageFileName)>();
                if (optionImages != null)
                {
                    for (int i = 0; i < dto.Options.Count; i++)
                    {
                        var optDto = dto.Options[i];
                        string? imageFileName = null;

                        if (i < optionImages.Count && optionImages[i] != null)
                        {
                            var uploadResult = await _fileService.UploadFileAsync(optionImages[i], _imageMainPath, _imageSubPath);
                            if (!uploadResult.Status)
                                return Result<GarmentAttributeDto>.Failure(uploadResult.Message ?? "Image upload failed");
                            imageFileName = uploadResult.Data!;
                            uploadedFileNames.Add(imageFileName);
                        }
                        else if (!string.IsNullOrEmpty(optDto.ImageUrl))
                        {
                            imageFileName = optDto.ImageUrl;
                        }

                        optionsWithImages.Add((optDto, imageFileName ?? string.Empty));
                    }
                }

                // --- إنشاء الكيان مع تعيين الفئة المحملة ---
                var entity = new GarmentAttribute
                {
                    Name = dto.Name.Trim(),
                    Category = category,              // ✅ استخدمنا كائن الفئة المُتَتَبَّع
                    ImageUrl = dto.ImageUrl
                };

                foreach (var (optDto, imgFileName) in optionsWithImages)
                {
                    entity.Options.Add(new GarmentAttributeOption
                    {
                        Value = optDto.Value.Trim(),
                        ImageUrl = imgFileName,
                        AdditionalQuantity = optDto.AdditionalQuantity
                    });
                }

                await _context.Set<GarmentAttribute>().AddAsync(entity);
                await _context.SaveChangesAsync();
                await _context.CommitTransactionAsync(transaction);

                return await GetByIdAsync(entity.Id);
            }
            catch (Exception ex)
            {
                await _context.RollbackTransactionAsync(transaction);

                // حذف الملفات المرفوعة
                foreach (var fileName in uploadedFileNames)
                    _fileService.DeleteFiles(Path.Combine(_imageMainPath, _imageSubPath), new List<string> { fileName });

                // تسجيل الخطأ للفحص
                Console.WriteLine($"CreateAsync Error: {ex.Message}");
                if (ex.InnerException != null)
                    Console.WriteLine($"Inner: {ex.InnerException.Message}");

                return Result<GarmentAttributeDto>.Failure($"Error: {ex.Message}", 500);
            }
        }

        public async Task<Result<GarmentAttributeDto>> UpdateAsync(int id, CreateGarmentAttributeDto dto, List<IFormFile>? optionImages)
        {
            var entity = await _context.Set<GarmentAttribute>()
                .Include(a => a.Options)
                .FirstOrDefaultAsync(a => a.Id == id);
            if (entity == null) return Result<GarmentAttributeDto>.Failure("Not found", 404);

            var categoryExists = await _context.Set<Category>().AnyAsync(c => c.Id == dto.CategoryId);
            if (!categoryExists) return Result<GarmentAttributeDto>.Failure("Category not found", 404);

            entity.Name = dto.Name.Trim();
            entity.CategoryId = dto.CategoryId;
            entity.ImageUrl = dto.ImageUrl;

            _context.Set<GarmentAttributeOption>().RemoveRange(entity.Options);
            entity.Options.Clear();

            foreach (var optDto in dto.Options)
            {
                entity.Options.Add(new GarmentAttributeOption
                {
                    Value = optDto.Value.Trim(),
                    ImageUrl = optDto.ImageUrl,
                    AdditionalQuantity = optDto.AdditionalQuantity
                });
            }

            await _context.SaveChangesAsync();
            return await GetByIdAsync(id);
        }

        public async Task<Result> DeleteAsync(int id)
        {
            var entity = await _context.Set<GarmentAttribute>().FindAsync(id);
            if (entity == null) return Result.Fail("Not found", 404);

            _context.Set<GarmentAttribute>().Remove(entity);
            await _context.SaveChangesAsync();
            return Result.Success("Deleted");
        }
    }

}
