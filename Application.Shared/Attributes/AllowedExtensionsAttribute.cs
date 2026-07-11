using Microsoft.AspNetCore.Http;
using System.ComponentModel.DataAnnotations;

namespace Application.Shared.Attributes
{
    public class AllowedExtensionsAttribute : ValidationAttribute
    {
        private string Extentions = "";
        public AllowedExtensionsAttribute()
        {

        }
        public AllowedExtensionsAttribute(string allowedExtentions)
        {
            Extentions=allowedExtentions;
        }
        protected override ValidationResult? IsValid(object? value, ValidationContext validationContext)
        {
            var File = value as IFormFile;
            if (File is not null) {
                var Extention = Path.GetExtension(File.FileName);

                var Result = Extentions.Split(",").Contains(Extention, StringComparer.OrdinalIgnoreCase);
                if (!Result) {
                    return new ValidationResult($"Only {Extentions} are Allowed !!");
                }
            }
            return ValidationResult.Success;
        }

    }
}
