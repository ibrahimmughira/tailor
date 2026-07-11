using Microsoft.AspNetCore.Http;
using System.ComponentModel.DataAnnotations;

namespace Application.Shared.Attributes
{
    public class AllowedFileSizeAttribute(int size = 5) : ValidationAttribute
    {
        private readonly int _Size = size;

        protected override ValidationResult? IsValid(object? value, ValidationContext validationContext)
        {
            var File = value as IFormFile;
            if (File is not null)
                if (File.Length>FilesOptions.MaxFileSizeInBytes)
                    return new ValidationResult($"Maximum Allowed Size is {FilesOptions.MaxFileSizeInMB} MB");
            return ValidationResult.Success;
        }
    }
}
