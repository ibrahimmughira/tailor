using Application.Core;
using Application.Core.Common.Interfaces;
using Microsoft.AspNetCore.Http;

namespace Application.Infrastructure.Services
{
    public class UploadService : IUploadService
    {
        private readonly string[] _allowedImageExtensions = { ".jpg", ".jpeg", ".png", ".gif" };
        private const long MaxFileSize = 2 * 1024 * 1024; // 2 MB

        public async Task<Result<string>> SaveImageAsync(IFormFile file, string subFolder = "components")
        {
            if (file is null || file.Length == 0)
                return Result<string>.Failure("No file provided");

            if (file.Length > MaxFileSize)
                return Result<string>.Failure("File size exceeds 2MB");

            var ext = Path.GetExtension(file.FileName).ToLowerInvariant();
            if (!_allowedImageExtensions.Contains(ext))
                return Result<string>.Failure("Invalid file type. Allowed: JPG, PNG, GIF");

            var fileName = $"{Guid.NewGuid()}{ext}";
            var folderPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads", subFolder);

            if (!Directory.Exists(folderPath))
                Directory.CreateDirectory(folderPath);

            var fullPath = Path.Combine(folderPath, fileName);

            using (var stream = new FileStream(fullPath, FileMode.Create))
            {
                await file.CopyToAsync(stream);
            }

            return Result<string>.Success(fileName);
        }

        public void DeleteImage(string fileName, string subFolder = "components")
        {
            if (string.IsNullOrWhiteSpace(fileName)) return;

            var fullPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads", subFolder, fileName);
            if (File.Exists(fullPath))
            {
                File.Delete(fullPath);
            }
        }
    }
}
