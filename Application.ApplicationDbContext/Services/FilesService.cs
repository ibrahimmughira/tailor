using Application.Core;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Logging;

namespace Application.Infrastructure.Services
{
    public class FilesService : IFileService
    {
        private static readonly string[] AllowedImageExtensions = { ".jpg", ".jpeg", ".png", ".gif", ".webp" };
        private readonly ILogger<FilesService> logger;
        public FilesService(ILogger<FilesService> logger)
        {
            this.logger = logger;
        }
        public async Task<Result<string>> UploadFileAsync(IFormFile file, string mainPath, string subPath, int maxSizeMB = 2)
        {
            // --- التحقق من الملف ---
            if (file is null || file.Length == 0)
                return Result<string>.Failure("File is empty");

            var ext = Path.GetExtension(file.FileName).ToLowerInvariant();
            if (!AllowedImageExtensions.Contains(ext))
                return Result<string>.Failure($"Invalid file type '{ext}'. Allowed: {string.Join(", ", AllowedImageExtensions)}");

            if (file.Length > maxSizeMB * 1024 * 1024)
                return Result<string>.Failure($"File size exceeds {maxSizeMB} MB");

            // --- إنشاء المجلدات ---
            var fullDir = Path.Combine(mainPath, subPath);
            if (!Directory.Exists(fullDir))
                Directory.CreateDirectory(fullDir);

            // --- توليد اسم فريد وحفظ الملف ---
            var fileName = $"{Guid.NewGuid()}{ext}";
            var fullPath = Path.Combine(fullDir, fileName);

            try
            {
                using (var stream = new FileStream(fullPath, FileMode.Create))
                {
                    await file.CopyToAsync(stream);
                }
                return Result<string>.Success(fileName);
            }
            catch (Exception ex)
            {
                this.logger.LogError($"Failed to save file: {ex.Message}", 500);
                return Result<string>.Failure($"Failed to save file: {ex.Message}", 500);
            }
        }

        public async Task<Result<List<string>>> UploadMultipleFilesAsync(List<IFormFile> files, string mainPath, string subPath, int maxSizeMB = 2)
        {
            if (files is null || files.Count == 0)
                return Result<List<string>>.Failure("No files provided");

            var fileNames = new List<string>();

            foreach (var file in files)
            {
                var result = await UploadFileAsync(file, mainPath, subPath, maxSizeMB);
                if (!result.Status)
                {
                    // تنظيف الملفات التي رُفعت قبل الفشل
                    foreach (var name in fileNames)
                        DeleteFile(mainPath, subPath, name);
                    return Result<List<string>>.Failure(result.Message ?? "Upload failed");
                }
                fileNames.Add(result.Data!);
            }

            return Result<List<string>>.Success(fileNames);
        }

        public Result DeleteFiles(string path, List<string> fileNames)
        {
            if (!Directory.Exists(path))
                return Result.Fail("Directory does not exist");

            foreach (var fileName in fileNames)
            {
                var fullPath = Path.Combine(path, fileName);
                if (File.Exists(fullPath))
                {
                    try { File.Delete(fullPath); }
                    catch { /* نتجاهل الخطأ لملف واحد */ }
                }
            }
            return Result.Success();
        }

        public async Task<Result<List<string>>> ChangeImagesAsync(List<IFormFile> newFiles, string mainPath, string subPath, List<string> oldFileNames)
        {
            // حذف القديمة
            var oldDir = Path.Combine(mainPath, subPath);
            DeleteFiles(oldDir, oldFileNames);

            // رفع الجديدة
            return await UploadMultipleFilesAsync(newFiles, mainPath, subPath);
        }

        // --- مساعد ---
        private void DeleteFile(string mainPath, string subPath, string fileName)
        {
            var fullPath = Path.Combine(mainPath, subPath, fileName);
            if (File.Exists(fullPath))
            {
                try { File.Delete(fullPath); } catch { }
            }
        }
    }
}
