using Application.Core;
using Application.Core.DTOs.Worker;
using Application.Domain.Common.Enums;
using Application.Domain.Entities.Worker;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Caching.Memory;

namespace Application.Infrastructure.Services
{
    public class WorkersService : IWorkersService
    {
        private readonly ApplicationDbContext _context;
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly ICurrentUserService _currentUserService;
        public WorkersService(ApplicationDbContext context, UserManager<ApplicationUser> userManager, ICurrentUserService currentUserService)
        {
            _context = context;
            _userManager = userManager;
            _currentUserService = currentUserService;
        }

        public async Task<Result<List<WorkerDto>>> GetWorkersAsync(WorkerType? type = null)
        {
            var query = _context.Set<WorkerProfile>().AsQueryable();
            if (type.HasValue)
                query = query.Where(w => w.Type == type.Value);



            var workers = await query
                .Select(w => new WorkerDto
                {
                    Id = w.UserId,
                    FullName = w.FullName,
                    Phone = w.Phone,
                    Type = w.Type,
                    JobTitle = w.JobTitle,
                    HireDate = w.HireDate,
                    Salary = w.Salary,
                    IsActive = w.IsActive,
                    ImageUrl = w.ImageFileName != null
                        ? "~/uploads/workers/{w.ImageFileName}"
                        : null
                })
                .ToListAsync();

            return Result<List<WorkerDto>>.Success(workers);
        }

        public async Task<Result<WorkerDto>> GetWorkerByIdAsync(string userId)
        {
            var worker = await _context.Set<WorkerProfile>()
                .FirstOrDefaultAsync(w => w.UserId == userId);

            if (worker == null) return Result<WorkerDto>.Failure("العامل غير موجود");

            // جلب الرمز النشط إن وجد
            var activePin = await _context.Set<WorkerActivationPin>()
                .Where(p => p.UserId == userId && !p.IsUsed && p.ExpiresAt > DateTime.UtcNow)
                .OrderByDescending(p => p.ExpiresAt)
                .FirstOrDefaultAsync();

            var dto = new WorkerDto
            {
                Id = worker.UserId,
                FullName = worker.FullName,
                Phone = worker.Phone,
                Type = worker.Type,
                JobTitle = worker.JobTitle,
                HireDate = worker.HireDate,
                Salary = worker.Salary,
                IsActive = worker.IsActive,
                ImageUrl = worker.ImageFileName != null
                    ? "~/uploads/workers/{worker.ImageFileName}"
                    : null
            };
            if (activePin is not null)
                dto.ActivationPin = activePin.Pin;

            return Result<WorkerDto>.Success(dto);
        }

        public async Task<Result<WorkerDto>> CreateWorkerAsync(CreateWorkerDto dto)
        {
            var CreatorId = _currentUserService.GetUserId();
            // 1. إنشاء المستخدم بكلمة مرور عشوائية
            string randomPassword = GenerateRandomPassword();

            var user = new ApplicationUser
            {
                UserName = dto.Email,
                Email = dto.Email,
                PhoneNumber = dto.Phone
            };
            var createResult = await _userManager.CreateAsync(user, randomPassword);
            if (!createResult.Succeeded)
                return Result<WorkerDto>.Failure(createResult.Errors.Select(e => e.Description));

            await _userManager.AddToRoleAsync(user, dto.Type.ToString());

            // 2. إنشاء WorkerProfile
            var profile = new WorkerProfile
            {
                UserId = user.Id,
                FullName = dto.FullName,
                Phone = dto.Phone,
                Type = dto.Type,
                JobTitle = dto.JobTitle ?? dto.Type.ToString(),
                HireDate = dto.HireDate ?? DateTime.UtcNow,
                Salary = dto.Salary,
                Address = dto.Address,
                IsActive = true
            };
            _context.Set<WorkerProfile>().Add(profile);
            await _context.SaveChangesAsync();

            // 3. توليد رمز PIN وتخزينه
            var pin = Random.Shared.Next(100000, 999999).ToString();

            var activationPin = new WorkerActivationPin
            {
                UserId = user.Id,
                Pin = pin,
                ExpiresAt = DateTime.UtcNow.AddHours(12),
                IsUsed = false,
                CreatedById = CreatorId,

            };
            _context.Set<WorkerActivationPin>().Add(activationPin);
            await _context.SaveChangesAsync();

            // 4. إرجاع النتيجة
            var dtoResult = new WorkerDto
            {
                Id = user.Id,
                FullName = profile.FullName,
                Phone = profile.Phone,
                Type = profile.Type,
                JobTitle = profile.JobTitle,
                HireDate = profile.HireDate,
                Salary = profile.Salary,
                IsActive = profile.IsActive,
                ActivationPin = pin   // أضف هذا الحقل مؤقتًا في WorkerDto
            };

            return Result<WorkerDto>.Created(dtoResult, message: "تم إنشاء العامل بنجاح");
        }

        public async Task<Result> UpdateWorkerAsync(string userId, UpdateWorkerDto dto)
        {
            var profile = await _context.Set<WorkerProfile>().FirstOrDefaultAsync(w => w.UserId == userId);
            if (profile == null) return Result.Fail("العامل غير موجود");

            if (dto.FullName != null) profile.FullName = dto.FullName;
            if (dto.Phone != null) profile.Phone = dto.Phone;
            if (dto.Type.HasValue) profile.Type = dto.Type.Value;
            if (dto.JobTitle != null) profile.JobTitle = dto.JobTitle;
            if (dto.Salary.HasValue) profile.Salary = dto.Salary;
            if (dto.Address != null) profile.Address = dto.Address;
            if (dto.IsActive.HasValue) profile.IsActive = dto.IsActive.Value;

            await _context.SaveChangesAsync();
            return Result.Success("تم تحديث بيانات العامل");
        }

        public async Task<Result> DeleteWorkerAsync(string userId)
        {
            var profile = await _context.Set<WorkerProfile>().FirstOrDefaultAsync(w => w.UserId == userId);
            if (profile == null) return Result.Fail("العامل غير موجود");

            var user = await _userManager.FindByIdAsync(userId);
            if (user != null)
                await _userManager.DeleteAsync(user);

            _context.Set<WorkerProfile>().Remove(profile);
            await _context.SaveChangesAsync();

            return Result.Success("تم حذف العامل");
        }

        public async Task<Result<ActivateDto>> ResetWorkerPasswordAsync(WorkerResetPasswordDto dto)
        {
            var currentAdminUserId = _currentUserService.GetUserId();
            if (string.IsNullOrEmpty(currentAdminUserId))
                return Result<ActivateDto>.Unauthorized("غير مصرح");
            // 1. التحقق من المدير الحالي
            var adminUser = await _userManager.FindByIdAsync(currentAdminUserId);
            if (adminUser == null)
                return Result<ActivateDto>.Failure("مدير غير موجود", 404);
            if (!await _userManager.CheckPasswordAsync(adminUser, dto.AdminPassword))
                return Result<ActivateDto>.Failure("كلمة مرور المدير غير صحيحة", 401);

            // 2. التحقق من العامل
            var workerProfile = await _context.Set<WorkerProfile>().FirstOrDefaultAsync(w => w.UserId == dto.UserId);
            if (workerProfile == null)
                return Result<ActivateDto>.Failure("العامل غير موجود", 404);

            var workerUser = await _userManager.FindByIdAsync(dto.UserId);
            if (workerUser == null)
                return Result<ActivateDto>.Failure("حساب المستخدم غير موجود", 404);

            // 3. تعطيل رموز PIN السابقة
            var previousPins = await _context.Set<WorkerActivationPin>()
                .Where(p => p.UserId == dto.UserId && !p.IsUsed && p.ExpiresAt > DateTime.UtcNow)
                .ToListAsync();
            foreach (var p in previousPins)
                p.IsUsed = true;

            // 4. إنشاء PIN جديد
            var pin = Random.Shared.Next(100000, 999999).ToString();
            var activationPin = new WorkerActivationPin
            {
                UserId = dto.UserId,
                CreatedById = currentAdminUserId,
                Pin = pin,
                ExpiresAt = DateTime.UtcNow.AddHours(12),
                IsUsed = false
            };
            _context.Set<WorkerActivationPin>().Add(activationPin);

            // 5. إعادة تعيين كلمة المرور إلى كلمة عشوائية
            var randomPassword = GenerateRandomPassword();
            var resetToken = await _userManager.GeneratePasswordResetTokenAsync(workerUser);
            var resetResult = await _userManager.ResetPasswordAsync(workerUser, resetToken, randomPassword);
            if (!resetResult.Succeeded)
                return Result<ActivateDto>.Failure(resetResult.Errors.Select(e => e.Description));

            await _context.SaveChangesAsync();

            var resultDto = new ActivateDto
            {
                Pin = pin,
                Email = workerUser.Email!
            };

            return Result<ActivateDto>.Success(resultDto, "تم إنشاء رمز PIN جديد بنجاح");
        }
        public async Task<Result> CheckEmailAsync(CheckEmailDto Dto)
        {
            var user = await _userManager.FindByEmailAsync(Dto.Email);
            if (user is null)
                return Result.Fail("البريد الإلكتروني غير مسجل او غير صحيح", 404);

            // هل يوجد PIN ساري غير مستخدم؟
            bool hasValidPin = await _context.Set<WorkerActivationPin>()
                .AnyAsync(p => p.UserId == user.Id && !p.IsUsed && p.ExpiresAt > DateTime.UtcNow);

            if (!hasValidPin)
                return Result.Fail("البريد الإلكتروني غير مسجل او غير صحيح", 404);

            return Result.Success("البريد الإلكتروني صحيح، انتقل للخطوة التالية");

        }

        public async Task<Result> ActivateWorkerAsync(ActivateDto dto)
        {
            var user = await _userManager.FindByEmailAsync(dto.Email);
            if (user == null)
                return Result.Fail("البريد الإلكتروني غير مسجل", 404);

            // البحث عن PIN ساري
            var pinRecord = await _context.Set<WorkerActivationPin>()
                .Where(p => p.UserId == user.Id && !p.IsUsed && p.ExpiresAt > DateTime.UtcNow)
                .OrderByDescending(p => p.ExpiresAt)
                .FirstOrDefaultAsync();

            if (pinRecord == null || pinRecord.Pin != dto.Pin)
                return Result.Fail("رمز PIN غير صحيح أو منتهي الصلاحية", 400);

            // تعيين كلمة المرور الجديدة
            var token = await _userManager.GeneratePasswordResetTokenAsync(user);
            var identityResult = await _userManager.ResetPasswordAsync(user, token, dto.NewPassword);
            if (!identityResult.Succeeded)
                return Result.Fail(identityResult.Errors.Select(e => e.Description), 400);

            // تحديث سجل PIN
            pinRecord.IsUsed = true;
            pinRecord.UsedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();

            return Result.Success("تم تفعيل الحساب بنجاح");

        }

        private string GenerateRandomPassword() =>
           string.Concat(
          "A",     // Uppercase
         "a",     // Lowercase
         "1",     // Digit
         "!",     // Special char
         Guid.NewGuid());
    }
}
