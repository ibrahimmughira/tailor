using Microsoft.AspNetCore.Http;

namespace Application.Core.Common.Interfaces
{
    public interface IUploadService
    {
        Task<Result<string>> SaveImageAsync(IFormFile file, string subFolder = "components");
        void DeleteImage(string fileName, string subFolder = "components");
    }
}
