using Application.Shared.Attributes;
using Microsoft.AspNetCore.Http;

namespace Application.Core.ViewModels
{
    public class CustomModelFile
    {
        public List<IFormFile>? Files { get; set; }
    }
}
