using Microsoft.AspNetCore.Http;
namespace Application.Core.IServices
{
    public interface IFileService
    {
        /// <summary>
        /// رفع ملف واحد وإرجاع اسم الملف المُولَّد
        /// </summary>
        Task<Result<string>> UploadFileAsync(IFormFile file, string mainPath, string subPath, int maxSizeMB = 2);

        /// <summary>
        /// رفع عدة ملفات وإرجاع أسمائها
        /// </summary>
        Task<Result<List<string>>> UploadMultipleFilesAsync(List<IFormFile> files, string mainPath, string subPath, int maxSizeMB = 2);

        /// <summary>
        /// حذف ملفات من المسار
        /// </summary>
        Result DeleteFiles(string path, List<string> fileNames);

        /// <summary>
        /// استبدال مجموعة صور (حذف القديمة ورفع الجديدة)
        /// </summary>
        Task<Result<List<string>>> ChangeImagesAsync(List<IFormFile> newFiles, string mainPath, string subPath, List<string> oldFileNames);
    }
}
