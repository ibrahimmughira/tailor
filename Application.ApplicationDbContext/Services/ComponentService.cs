using Application.Core;
using Application.Core.Common.Interfaces;
using Application.Core.DTOs.Components;
using Application.Domain.Common.Enums;
using Application.Domain.Entities.Garment;
using Microsoft.AspNetCore.Http;

namespace Application.Infrastructure.Services
{
    public class ComponentService : IComponentService
    {
        private readonly IApplicationDbContext _context;
        private readonly IFileService _fileService;
        private readonly string _imageMainPath = "wwwroot";
        private readonly string _imageSubPath = "uploads/components";

        public ComponentService(IApplicationDbContext context, IFileService fileService)
        {
            _context = context;
            _fileService = fileService;
        }

        public async Task<Result<ComponentDto>> CreateAsync(CreateComponentDto dto, IFormFile? file)
        {
            // --- التحقق من الفئة ---
            var categoryExists = await _context.Set<Category>().AnyAsync(c => c.Id == dto.CategoryId);
            if (!categoryExists)
                return Result<ComponentDto>.Failure("Category not found", 404);

            // --- التحقق من UnitType ---
            UnitType? unit = null;
            if (!string.IsNullOrEmpty(dto.Unit))
            {
                if (!Enum.TryParse<UnitType>(dto.Unit, out var parsedUnit))
                    return Result<ComponentDto>.Failure($"Invalid unit '{dto.Unit}'");
                unit = parsedUnit;
            }

            string? imageFileName = null;

            // بدء معاملة قاعدة البيانات
            using var transaction = await _context.BeginTransactionAsync();

            try
            {
                // --- رفع الصورة (إن وجدت) ---
                if (file != null)
                {
                    var uploadResult = await _fileService.UploadFileAsync(file, _imageMainPath, _imageSubPath);
                    if (!uploadResult.Status)
                        return Result<ComponentDto>.Failure(uploadResult.Message ?? "Image upload failed");
                    imageFileName = uploadResult.Data!;
                }

                // --- إنشاء الكيان ---
                var component = new Component
                {
                    Name = dto.Name.Trim(),
                    imageFileName = imageFileName ?? string.Empty,
                    CategoryId = dto.CategoryId,
                    StockQuantity = dto.StockQuantity,
                    Unit = unit,
                    UnitPrice = dto.UnitPrice,
                    CreateAt = DateTime.UtcNow
                };

                foreach (var attrDto in dto.ComponentAttributes)
                {
                    if (!Enum.TryParse<FormFieldType>(attrDto.DataType, out var dataType))
                        return Result<ComponentDto>.Failure($"Invalid data type '{attrDto.DataType}'");

                    var attribute = new ComponentAttribute
                    {
                        Name = attrDto.Name.Trim(),
                        DataType = dataType
                    };
                    var value = new ComponentAttributeValue
                    {
                        Value = attrDto.Value ?? string.Empty,
                        Attribute = attribute
                    };
                    attribute.AttributeValue.Add(value);
                    component.ComponentAttributes.Add(attribute);
                }

                // إضافة ربط المكوّن بفئات الملابس (CategoryComponent)
                if (dto.GarmentIds != null && dto.GarmentIds.Any())
                {
                    foreach (var catId in dto.GarmentIds)
                    {
                        // التحقق من وجود الفئة (اختياري)
                        var catExists = await _context.Set<Category>().AnyAsync(c => c.Id == catId && c.Type == CategoryType.Garment);
                        if (!catExists)
                            return Result<ComponentDto>.Failure($"Garment category with id {catId} not found");

                        component.CategoryComponents.Add(new CategoryComponent { CategoryId = catId });
                    }
                }

                await _context.Set<Component>().AddAsync(component);
                await _context.SaveChangesAsync();

                // تثبيت المعاملة
                await _context.CommitTransactionAsync(transaction);

                return await GetByIdAsync(component.Id);
            }
            catch
            {
                // تراجع عن قاعدة البيانات
                await _context.RollbackTransactionAsync(transaction);

                // حذف الصورة إذا رُفعت
                if (imageFileName != null)
                    _fileService.DeleteFiles(Path.Combine(_imageMainPath, _imageSubPath), new List<string> { imageFileName });

                return Result<ComponentDto>.Failure("An error occurred while creating the component", 500);
            }
        }

        public async Task<Result> DeleteAsync(int id)
        {
            // 1. جلب المكون مع بيانات الصورة
            var component = await _context.Set<Component>()
                .FirstOrDefaultAsync(c => c.Id == id);

            if (component == null)
                return Result.Fail("Component not found", 404);

            // 2. تسجيل اسم الصورة القديمة (إن وجدت)
            var oldImageFileName = component.imageFileName;

            // 3. بدء معاملة قاعدة البيانات
            using var transaction = await _context.BeginTransactionAsync();

            try
            {
                // 4. حذف الكيان من قاعدة البيانات
                _context.Set<Component>().Remove(component);
                await _context.SaveChangesAsync();

                // 5. تثبيت المعاملة (الحذف تم بنجاح)
                await _context.CommitTransactionAsync(transaction);

                // 6. حذف ملف الصورة من القرص بعد نجاح العملية
                if (!string.IsNullOrEmpty(oldImageFileName))
                {
                    _fileService.DeleteFiles(
                        Path.Combine(_imageMainPath, _imageSubPath),
                        new List<string> { oldImageFileName }
                    );
                }

                return Result.Success("Component deleted successfully");
            }
            catch
            {
                // 7. في حالة الفشل، نتراجع عن المعاملة فقط (الملف لم يُحذف بعد)
                await _context.RollbackTransactionAsync(transaction);
                return Result.Fail("An error occurred while deleting the component", 500);
            }
        }

        // ... GetAllAsync, GetByIdAsync (تبقى كما هي) ...
        public async Task<Result<List<ComponentDto>>> GetAllAsync()
        {
            var components = await _context.Set<Component>()
                .Include(c => c.ComponentAttributes)
                    .ThenInclude(a => a.AttributeValue)
                .Select(c => new ComponentDto
                {
                    Id = c.Id,
                    Name = c.Name,
                    imageFileName = c.imageFileName,
                    CategoryId = c.CategoryId,
                    StockQuantity = c.StockQuantity,
                    Unit = c.Unit.HasValue ? c.Unit.Value.ToString() : null,
                    CreatedAt = c.CreateAt,
                    ComponentAttributes = c.ComponentAttributes.Select(a => new ComponentAttributeDto
                    {
                        Id = a.Id,
                        Name = a.Name,
                        DataType = a.DataType.ToString(),
                        AttributeValues = a.AttributeValue.Select(v => new ComponentAttributeValueDto
                        {
                            Id = v.Id,
                            Value = v.Value,
                            AttributeId = v.AttributeId
                        }).ToList()
                    }).ToList()
                })
                .ToListAsync();

            return Result<List<ComponentDto>>.Success(components);
        }

        public async Task<Result<ComponentDto>> GetByIdAsync(int id)
        {
            var component = await _context.Set<Component>()
                .Include(c => c.ComponentAttributes)
                    .ThenInclude(a => a.AttributeValue)
                .FirstOrDefaultAsync(c => c.Id == id);

            if (component == null)
                return Result<ComponentDto>.Failure("Component not found", 404);

            var dto = new ComponentDto
            {
                Id = component.Id,
                Name = component.Name,
                imageFileName = component.imageFileName,
                CategoryId = component.CategoryId,
                StockQuantity = component.StockQuantity,
                Unit = component.Unit.HasValue ? component.Unit.Value.ToString() : null,
                CreatedAt = component.CreateAt,
                ComponentAttributes = component.ComponentAttributes.Select(a => new ComponentAttributeDto
                {
                    Id = a.Id,
                    Name = a.Name,
                    DataType = a.DataType.ToString(),
                    AttributeValues = a.AttributeValue.Select(v => new ComponentAttributeValueDto
                    {
                        Id = v.Id,
                        Value = v.Value,
                        AttributeId = v.AttributeId
                    }).ToList()
                }).ToList()
            };

            return Result<ComponentDto>.Success(dto);
        }

        public async Task<Result<ComponentDto>> UpdateAsync(int id, UpdateComponentDto dto, IFormFile? file)
        {
            // --- التحقق من وجود المكوّن ---
            var component = await _context.Set<Component>()
                .Include(c => c.ComponentAttributes)
                    .ThenInclude(a => a.AttributeValue)
                .FirstOrDefaultAsync(c => c.Id == id);

            if (component == null)
                return Result<ComponentDto>.Failure("Component not found", 404);

            // --- التحقق من الفئة ---
            var categoryExists = await _context.Set<Category>().AnyAsync(c => c.Id == dto.CategoryId);
            if (!categoryExists)
                return Result<ComponentDto>.Failure("Category not found", 404);

            // --- التحقق من الوحدة ---
            UnitType? unit = null;
            if (!string.IsNullOrEmpty(dto.Unit))
            {
                if (!Enum.TryParse<UnitType>(dto.Unit, out var parsedUnit))
                    return Result<ComponentDto>.Failure($"Invalid unit '{dto.Unit}'");
                unit = parsedUnit;
            }

            string? newImageFileName = null;
            string? oldImageFileName = component.imageFileName;

            using var transaction = await _context.BeginTransactionAsync();

            try
            {
                // --- رفع صورة جديدة إن وجدت ---
                if (file != null)
                {
                    var uploadResult = await _fileService.UploadFileAsync(file, _imageMainPath, _imageSubPath);
                    if (!uploadResult.Status)
                        return Result<ComponentDto>.Failure(uploadResult.Message ?? "Image upload failed");
                    newImageFileName = uploadResult.Data!;
                }

                // --- تحديث الحقول الأساسية ---
                component.Name = dto.Name.Trim();
                component.CategoryId = dto.CategoryId;
                component.StockQuantity = dto.StockQuantity;
                component.Unit = unit;
                component.UnitPrice = dto.UnitPrice;
                if (newImageFileName != null)
                {
                    component.imageFileName = newImageFileName;
                }

                // --- تحديث الخصائص (نحذف القديمة ثم نضيف الجديدة) ---
                _context.Set<ComponentAttributeValue>().RemoveRange(
                    component.ComponentAttributes.SelectMany(a => a.AttributeValue)
                );
                _context.Set<ComponentAttribute>().RemoveRange(component.ComponentAttributes);
                component.ComponentAttributes.Clear();

                foreach (var attrDto in dto.ComponentAttributes)
                {
                    if (!Enum.TryParse<FormFieldType>(attrDto.DataType, out var dataType))
                        return Result<ComponentDto>.Failure($"Invalid data type '{attrDto.DataType}'");

                    var attribute = new ComponentAttribute
                    {
                        Name = attrDto.Name.Trim(),
                        DataType = dataType
                    };
                    var value = new ComponentAttributeValue
                    {
                        Value = attrDto.Value ?? string.Empty,
                        Attribute = attribute
                    };
                    attribute.AttributeValue.Add(value);
                    component.ComponentAttributes.Add(attribute);
                }

                // إضافة ربط المكوّن بفئات الملابس (CategoryComponent)
                if (dto.GarmentIds != null && dto.GarmentIds.Any())
                {
                    foreach (var catId in dto.GarmentIds)
                    {
                        // التحقق من وجود الفئة (اختياري)
                        var catExists = await _context.Set<Category>().AnyAsync(c => c.Id == catId && c.Type == CategoryType.Garment);
                        if (!catExists)
                            return Result<ComponentDto>.Failure($"Garment category with id {catId} not found");

                        component.CategoryComponents.Add(new CategoryComponent { CategoryId = catId });
                    }
                }
                await _context.SaveChangesAsync();
                await _context.CommitTransactionAsync(transaction);

                // --- حذف الصورة القديمة بعد نجاح كل شيء ---
                if (newImageFileName != null && !string.IsNullOrEmpty(oldImageFileName))
                {
                    _fileService.DeleteFiles(Path.Combine(_imageMainPath, _imageSubPath), new List<string> { oldImageFileName });
                }

                return await GetByIdAsync(component.Id);
            }
            catch
            {
                await _context.RollbackTransactionAsync(transaction);

                // حذف الصورة الجديدة التي ربما رُفعت إذا فشل التعديل
                if (newImageFileName != null)
                    _fileService.DeleteFiles(Path.Combine(_imageMainPath, _imageSubPath), new List<string> { newImageFileName });

                return Result<ComponentDto>.Failure("An error occurred while updating the component", 500);
            }
        }
    }
}
