using Application.Domain.Common.Enums;
using System.Text.Json.Serialization;

namespace Application.Core.DTOs.Categories
{
    public class CreateCategoryDto
    {
        [Required(ErrorMessage = "Name is required")]
        [StringLength(200)]
        public string Name { get; set; } = string.Empty;

        [Required(ErrorMessage = "Category Type is required")]
        [EnumDataType(typeof(CategoryType), ErrorMessage = "Invalid category type")]
        [JsonConverter(typeof(JsonStringEnumConverter))]
        public CategoryType Type { get; set; }
    }
}
