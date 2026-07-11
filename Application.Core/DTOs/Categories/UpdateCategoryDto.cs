
namespace Application.Core.DTOs.Categories
{
    public class UpdateCategoryDto
    {
        [Required(ErrorMessage = "Name is required")]
        [StringLength(200)]
        public string Name { get; set; } = string.Empty;

    }
}
