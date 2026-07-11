namespace Application.Core.DTOs.product
{
    public class CreateProductDto
    {
        [Required] public string Name { get; set; } = string.Empty;
        public string? Description { get; set; }
        public string? ImageUrl { get; set; }
        public List<CreateProductComponentDto> ProductComponents { get; set; } = new();
        public List<CreateDesignOptionDto> DesignOptions { get; set; } = new();
    }
}
